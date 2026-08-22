import { defaultContent, type SiteContent } from "./content";
import { sanityClient } from "@/sanity/client";

const query = `*[_type == "siteContent"][0]{
  announcement,
  hero{eyebrow,title,description,primaryLabel,primaryUrl,secondaryLabel,"media":{"url":video.asset->url,"poster":poster.asset->url}},
  clients[]{name,"logo":logo.asset->url},
  projects[]{number,title,client,discipline,featured,shape,"media":{"url":video.asset->url,"poster":poster.asset->url},role,brief,deliverables,timeline,result},
  services[]{number,title,description},
  testimonials[]{quote,name,role,company},
  about{kicker,title,lead,body,"portrait":portrait.asset->url,availability},
  contact{email,instagram,linkedin}, seo{title,description,domain}
}`;

export async function getSiteContent(): Promise<SiteContent> {
  if (!sanityClient) return defaultContent;
  try {
    const content = await sanityClient.fetch<SiteContent | null>(query, {}, { next: { revalidate: 60 } });
    if (!content?.projects?.length) return defaultContent;
    return {
      ...defaultContent,
      ...content,
      announcement: content.announcement || defaultContent.announcement,
      hero: {
        ...defaultContent.hero,
        ...content.hero,
        media: {
          ...defaultContent.hero.media,
          ...content.hero?.media,
          url: content.hero?.media?.url || defaultContent.hero.media.url,
        },
      },
      clients: content.clients?.length ? content.clients.map((client, index) => ({
        ...defaultContent.clients[index],
        ...client,
        name: client.name || defaultContent.clients[index]?.name || "Client",
        logo: client.logo || defaultContent.clients[index]?.logo,
      })) : defaultContent.clients,
      projects: content.projects.map((project, index) => ({
        ...defaultContent.projects[index],
        ...project,
        media: {
          ...defaultContent.projects[index]?.media,
          ...project.media,
          url: project.media?.url || defaultContent.projects[index]?.media.url || defaultContent.hero.media.url,
        },
      })),
      services: content.services?.length ? content.services : defaultContent.services,
      testimonials: content.testimonials?.length ? content.testimonials : defaultContent.testimonials,
      about: {
        ...defaultContent.about,
        ...content.about,
        portrait: content.about?.portrait || defaultContent.about.portrait,
        availability: content.about?.availability?.length ? content.about.availability : defaultContent.about.availability,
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
