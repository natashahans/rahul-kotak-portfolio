import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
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
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();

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
  const content = await getSiteContent();

  const featuredProjects = content.projects
    .filter((project) => project.featured)
    .slice(0, 5);

  return (
    <>
      <main id="top">
        <SmoothScroll />
        <ScrollReveals />
        <Header wordmark={content.wordmark} copy={content.copy} contactLabel={content.hero.primaryLabel} contactUrl={content.hero.primaryUrl} />

        <Hero content={content.hero} />

        <div className="home-content">
          {content.announcement && <AnnouncementBar message={content.announcement} href={content.hero.primaryUrl} />}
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
      <Footer wordmark={content.wordmark} copy={content.copy} />
    </>
  );
}