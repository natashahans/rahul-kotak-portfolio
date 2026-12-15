import desktopCover from "@/app/hero-covers/desktop.webp";
import portraitCover from "@/app/hero-covers/portrait.webp";
import { cache } from "react";
import { defaultContent, type SiteContent } from "./content";
import { portfolioId } from "@/sanity/env";
import { sanityClient } from "@/sanity/client";

const filmPosters: Record<string, string> = {
  "3a9306662697751f96d710555b78851c7d96f118.mp4": "/images/posters/ramon-bejar.jpg",
  "97f97781a958d9376a71567edfc37bb8e442b228.mp4": "/images/posters/christian-provenzano.jpg",
  "a0eaba9638e3d705cbf12e30fb607e828b5cb115.mp4": "/images/posters/thana-parfums.jpg",
  "a116945feb7f68e7b93e1862579fad67eb80f391.mp4": "/images/posters/if-only-collection.jpg",
};

function heroCover(url: string | undefined, width: number) {
  if (!url) return undefined;
  // These exact Sanity assets ship with the page. New Studio uploads use the CDN immediately.
  const filename = url.split("/").pop();
  if (filename === "de7811704ac4c6abe5a639f92a790617887b9625-1080x1920.png") return portraitCover.src;
  if (filename === "d1ea20bc49a681603084dd5112b23f650a77402e-1832x886.png") return desktopCover.src;
  return url + "?w=" + width + "&fit=max&auto=format&q=78";
}

const query = `*[_type == "siteContent" && _id == $portfolioId][0]{
  copy, announcement, "wordmark":wordmark.asset->url,
  hero{eyebrow,title,description,primaryLabel,primaryUrl,"media":{"mobileUrl":mobileVideo.asset->url,"url":video.asset->url,"poster":poster.asset->url,"mobilePoster":mobilePoster.asset->url,"posterPreview":poster.asset->metadata.lqip,"mobilePreview":mobilePoster.asset->metadata.lqip}},
  clients[]{_key,name,"logo":logo.asset->url,"filename":logo.asset->originalFilename,"aspectRatio":logo.asset->metadata.dimensions.aspectRatio},
  projects[]{number,title,discipline,featured,shape,"media":{"url":video.asset->url,"poster":poster.asset->url}},
  services[]{_key,number,title,description,"still":still.asset->url},
  testimonials[]{quote,name,role,company},
  about{kicker,title,lead,body,"portrait":portrait.asset->url,"portraitPreview":portrait.asset->metadata.lqip,availability},
  contact{email,instagram,linkedin}, seo{title,description,domain}
}`;

// Keep successful published reads briefly on warm servers. Draft previews stay fresh.
let published: { content: SiteContent; expires: number } | undefined;

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (process.env.NODE_ENV === "production" && published && published.expires > Date.now()) return published.content;
  if (!sanityClient) return defaultContent;
  try {
    const content = await sanityClient.fetch<SiteContent | null>(query, { portfolioId }, { cache: "no-store" });
    if (!content) return defaultContent;
    const resolved: SiteContent = {
      ...defaultContent,
      ...content,
      copy: { ...defaultContent.copy, ...content.copy },
      wordmark: content.wordmark || defaultContent.wordmark,
      announcement: content.announcement ?? defaultContent.announcement,
      hero: {
        ...defaultContent.hero,
        ...content.hero,
        title: content.hero?.title || defaultContent.hero.title,
        primaryLabel: content.hero?.primaryLabel ?? defaultContent.hero.primaryLabel,
        primaryUrl: content.hero?.primaryUrl ?? defaultContent.hero.primaryUrl,
        media: {
          ...defaultContent.hero.media,
          ...content.hero?.media,
          poster: heroCover(content.hero?.media?.poster, 1920) || defaultContent.hero.media.poster,
          mobilePoster: heroCover(content.hero?.media?.mobilePoster, 900) || defaultContent.hero.media.mobilePoster,
          url: content.hero?.media?.url || defaultContent.hero.media.url,
        },
      },
      clients: content.clients?.flatMap((client: SiteContent["clients"][number] & { filename?: string }) => {
        const name = client.name?.trim() || client.filename?.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        if (!name && !client.logo) return [];
        return [{ _key: client._key, name: name || "Client logo", logo: client.logo, aspectRatio: client.aspectRatio }];
      }) ?? defaultContent.clients,
      projects: content.projects?.map(project => {
        const filename = project.media?.url?.split("/").pop();
        const poster = project.media?.poster || (filename && filmPosters[filename]);
        return poster ? { ...project, media: { ...project.media, poster } } : project;
      }) ?? defaultContent.projects,
      services: content.services?.map((service, index) => ({
        ...service,
        number: String(index + 1).padStart(2, "0"),
      })) ?? defaultContent.services,
      testimonials: content.testimonials ?? defaultContent.testimonials,
      about: {
        ...defaultContent.about,
        ...content.about,
        portrait: content.about?.portrait || defaultContent.about.portrait,
        portraitPreview: content.about?.portrait
          ? content.about.portraitPreview || content.about.portrait + "?w=24&q=45"
          : defaultContent.about.portraitPreview,
        availability: content.about?.availability ?? defaultContent.about.availability,
      },
      contact: {
        ...defaultContent.contact,
        ...content.contact,
        email: content.contact?.email || defaultContent.contact.email,
        instagram: content.contact?.instagram || defaultContent.contact.instagram,
        linkedin: content.contact?.linkedin || defaultContent.contact.linkedin,
      },
      seo: {
        ...defaultContent.seo,
        ...content.seo,
        title: content.seo?.title || defaultContent.seo.title,
        description: content.seo?.description || defaultContent.seo.description,
        domain: content.seo?.domain || defaultContent.seo.domain,
      },
    };
    if (process.env.NODE_ENV === "production") published = { content: resolved, expires: Date.now() + 30_000 };
    return resolved;
  } catch {
    return published?.content ?? defaultContent;
  }
});
