import { defaultContent, type SiteContent } from "./content";
import { sanityClient } from "@/sanity/client";

const query = `*[_type == "siteContent"][0]{
  copy, announcement, "wordmark":wordmark.asset->url,
  hero{eyebrow,title,description,primaryLabel,primaryUrl,"media":{"url":video.asset->url,"poster":poster.asset->url}},
  clients[]{name,"logo":logo.asset->url},
  projects[]{number,title,discipline,featured,shape,"media":{"url":video.asset->url,"poster":poster.asset->url}},
  services[]{number,title,description,"still":still.asset->url},
  testimonials[]{quote,name,role,company},
  about{kicker,title,lead,body,"portrait":portrait.asset->url,availability},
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
          url: content.hero?.media?.url || defaultContent.hero.media.url,
        },
      },
      clients: content.clients ?? defaultContent.clients,
      projects: content.projects ?? defaultContent.projects,
      services: content.services ?? defaultContent.services,
      testimonials: content.testimonials ?? defaultContent.testimonials,
      about: {
        ...defaultContent.about,
        ...content.about,
        portrait: content.about?.portrait || defaultContent.about.portrait,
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
