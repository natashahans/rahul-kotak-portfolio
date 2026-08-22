import Header from "@/components/Header";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import AnnouncementBar from "@/components/AnnouncementBar";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import ScrollReel from "@/components/ScrollReel";
import ProjectArchive from "@/components/ProjectArchive";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { getSiteContent } from "@/lib/get-site-content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSiteContent();
  return { title: seo.title, description: seo.description, alternates: { canonical: seo.domain } };
}

export default async function Home() {
  const content = await getSiteContent();
  return (
    <main>
      <Preloader />
      <AnnouncementBar message={content.announcement} href={content.hero.primaryUrl} />
      <SmoothScroll />
      <Header />
      <Hero content={content.hero} />
      <ClientStrip clients={content.clients} />
      <div className="work-world">
        <ScrollReel films={content.projects.filter((project) => project.featured).slice(0, 4)} />
        <ProjectArchive projects={content.projects.filter((project) => !project.featured)} />
      </div>
      <ServicesSection services={content.services} />
      <TestimonialsSection testimonials={content.testimonials} />
      <AboutSection about={content.about} contact={content.contact} />
    </main>
  );
}
