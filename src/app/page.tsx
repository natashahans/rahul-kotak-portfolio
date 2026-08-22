import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import ScrollReel from "@/components/ScrollReel";
import ProjectArchive from "@/components/ProjectArchive";
import AboutSection from "@/components/AboutSection";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import ServicesSection from "@/components/ServicesSection";
import AnnouncementBar from "@/components/AnnouncementBar";

export default function Home() {
  return (
    <main>
      <Preloader />
      <AnnouncementBar />
      <SmoothScroll />
      <Header />
      <Hero />
      <ClientStrip />
      <div className="work-world">
        <ScrollReel />
        <ProjectArchive />
      </div>
      <ServicesSection />
      <AboutSection />
    </main>
  );
}
