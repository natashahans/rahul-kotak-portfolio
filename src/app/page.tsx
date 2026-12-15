import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveals from "@/components/ScrollReveals";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import ScrollReel from "@/components/ScrollReel";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { getSiteContent } from "@/lib/get-site-content";
import type { SiteContent } from "@/lib/content";
import type { Metadata } from "next";

function personMetadata(email: string, profiles: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rahul Kotak",
    url: "https://rahulkotak.com",
    image: "https://rahulkotak.com/images/rahul-kotak-portrait.jpg",
    jobTitle: "Visual Art Director & Senior AI Filmmaker",
    email: `mailto:${email}`,
    sameAs: profiles,
    homeLocation: {
      "@type": "Place",
      name: "Dubai, United Arab Emirates",
    },
    knowsAbout: [
      "Product commercials",
      "Brand films",
      "CGI advertising",
      "3D animation",
      "AI filmmaking",
      "Visual art direction",
    ],
  };
}

async function getPageContent() {
  const content = await getSiteContent();
  const preview = process.env.NODE_ENV === "development" && process.env.ENABLE_COPY_PREVIEW === "true" && process.env.PORTFOLIO_COPY_PREVIEW;
  if (!preview) return content;
  type CopyPreview = Pick<SiteContent, "copy"> & {
    hero: Pick<SiteContent["hero"], "title" | "eyebrow" | "description" | "primaryLabel">;
    about: Omit<SiteContent["about"], "portrait">;
    seo: Pick<SiteContent["seo"], "title" | "description">;
    services: Record<string, { title: string; description: string }>;
  };
  const draft: CopyPreview = JSON.parse(preview);
  return {
    ...content,
    copy: { ...content.copy, ...draft.copy },
    hero: { ...content.hero, ...draft.hero },
    about: { ...content.about, ...draft.about },
    seo: { ...content.seo, ...draft.seo },
    services: content.services.map(service => ({ ...service, ...draft.services[service.number] })),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPageContent();

  return {
    title: content.seo.title,
    description: content.seo.description,

    alternates: {
      canonical: content.seo.domain,
    },

    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      url: content.seo.domain,
      siteName: "Rahul Kotak",
      type: "website",
      images: [
        {
          url: content.about.portrait,
          width: 1200,
          height: 1500,
          alt: "Rahul Kotak — Visual Art Director & AI Filmmaker",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: content.seo.title,
      description: content.seo.description,
      images: [content.about.portrait],
    },
  };
}

export default async function Home() {
  const content = await getPageContent();

  const featuredProjects = content.projects
    .filter((project) => project.featured)
    .slice(0, 5);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(personMetadata(content.contact.email, [content.contact.instagram, content.contact.linkedin])).replace(/</g, "\\u003c"),
      }} />
      <main id="top" className="portfolio-main">
        <SmoothScroll />
        <ScrollReveals />
        <Header wordmark={content.wordmark} copy={content.copy} contactLabel={content.hero.primaryLabel} contactUrl={content.hero.primaryUrl} />

        <Hero content={content.hero} />

        <div className="home-content">
          <ClientStrip copy={content.copy} clients={content.clients} />

          <div className="work-world">
            <ScrollReel copy={content.copy} films={featuredProjects} />
          </div>

          <ServicesSection copy={content.copy} services={content.services} />

          <TestimonialsSection copy={content.copy} testimonials={content.testimonials} />

          <AboutSection copy={content.copy}
            about={content.about}
            contact={content.contact}
          />
        </div>
      </main>
      <Footer email={content.contact.email} wordmark={content.wordmark} copy={content.copy} />
    </>
  );
}