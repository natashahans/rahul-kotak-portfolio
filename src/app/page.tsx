import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import ImpactSection from "@/components/ImpactSection";
import FixedTicker from "@/components/FixedTicker";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ClientStrip />
      <ImpactSection />
      <FixedTicker />
    </main>
  );
}