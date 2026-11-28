import { defaultContent, type SiteContent } from "./content";
import { sanityClient } from "@/sanity/client";

const filmPosters: Record<string, string> = {
  "3a9306662697751f96d710555b78851c7d96f118.mp4": "/images/posters/ramon-bejar.jpg",
  "97f97781a958d9376a71567edfc37bb8e442b228.mp4": "/images/posters/christian-provenzano.jpg",
  "a0eaba9638e3d705cbf12e30fb607e828b5cb115.mp4": "/images/posters/thana-parfums.jpg",
  "a116945feb7f68e7b93e1862579fad67eb80f391.mp4": "/images/posters/if-only-collection.jpg",
};

function heroCover(url: string | undefined, width: number) {
  return url ? url + "?w=" + width + "&fit=max&auto=format&q=78" : undefined;
}

const query = `*[_type == "siteContent"][0]{
  copy, announcement, "wordmark":wordmark.asset->url,
  hero{eyebrow,title,description,primaryLabel,primaryUrl,"media":{"mobileUrl":mobileVideo.asset->url,"url":video.asset->url,"poster":poster.asset->url,"mobilePoster":mobilePoster.asset->url}},
  clients[]{name,"logo":logo.asset->url},
  projects[]{number,title,discipline,featured,shape,"media":{"url":video.asset->url,"poster":poster.asset->url}},
  services[]{number,title,description,"still":still.asset->url},
  testimonials[]{quote,name,role,company},
  about{kicker,title,lead,body,"portrait":portrait.asset->url,"portraitPreview":portrait.asset->metadata.lqip,availability},
  contact{email,instagram,linkedin}, seo{title,description,domain}
}`;

export async function getSiteContent(): Promise<SiteContent> {
  if (!sanityClient) return defaultContent;
  try {
    const content = await sanityClient.fetch<SiteContent | null>(query, {}, { cache: "no-store" });
    if (!content) return defaultContent;
    return {
      ...defaultContent,
      ...content,
      copy: { ...defaultContent.copy, ...content.copy },
      wordmark: content.wordmark || defaultContent.wordmark,
      announcement: content.announcement ?? defaultContent.announcement,
      hero: {
        ...defaultContent.hero,
        ...content.hero,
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
      clients: content.clients ?? defaultContent.clients,
      projects: content.projects?.map(project => {
        const filename = project.media?.url?.split("/").pop();
        const poster = project.media?.poster || (filename && filmPosters[filename]);
        return poster ? { ...project, media: { ...project.media, poster } } : project;
      }) ?? defaultContent.projects,
      services: content.services ?? defaultContent.services,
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
  } catch {
    return defaultContent;
  }
}
