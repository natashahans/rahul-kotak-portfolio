import HeroShowreel from "@/components/HeroShowreel";
import type { SiteContent } from "@/lib/content";

export default function Hero({ content }: { content: SiteContent["hero"] }) {
  return (
    <section className="hero hero--full-bleed hero--editorial">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            {content.eyebrow}
          </p>

          <h1 className="hero-title">{content.title}</h1>

          <p className="hero-description">{content.description}</p>

        </div>

        <div className="hero-media">
          <HeroShowreel src={content.media.url} poster={content.media.poster} />
        </div>
      </div>
    </section>
  );
}
