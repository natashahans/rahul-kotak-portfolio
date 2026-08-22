import Header from "@/components/Header";
// import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveals from "@/components/ScrollReveals";
import AnnouncementBar from "@/components/AnnouncementBar";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import ScrollReel from "@/components/ScrollReel";
// import ProjectArchive from "@/components/ProjectArchive";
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

  if (featuredProjects.length >= 3) {
    [featuredProjects[1], featuredProjects[2]] = [
      featuredProjects[2],
      featuredProjects[1],
    ];
  }

  return (
    <main>
      {/* <Preloader /> */}

      <AnnouncementBar
        message={content.announcement}
        href={content.hero.primaryUrl}
      />

      <SmoothScroll />
      <ScrollReveals />
      <Header />

      <Hero content={content.hero} />

      <ClientStrip clients={content.clients} />

      <div className="work-world">
        <ScrollReel films={featuredProjects} />

        {/* 
        <ProjectArchive
          projects={content.projects.filter((project) => !project.featured)}
        />
        */}
      </div>

      <ServicesSection services={content.services} />

      <TestimonialsSection testimonials={content.testimonials} />

      <AboutSection
        about={content.about}
        contact={content.contact}
      />
    </main>
  );
}