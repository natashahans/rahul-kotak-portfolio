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
          <HeroShowreel key={content.media.url} src={content.media.url} mobileSrc={content.media.mobileUrl} poster={content.media.poster} mobilePoster={content.media.mobilePoster} />
        </div>
      </div>
    </section>
  );
}
