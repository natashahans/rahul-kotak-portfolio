import HeroShowreel from "@/components/HeroShowreel";
import type { SiteContent } from "@/lib/content";

export default function Hero({ content }: { content: SiteContent["hero"] }) {
  const description = content.description.trim() ===
    "Product commercials and campaigns for brands and agencies. Built at AI speed, at a fraction of traditional cost."
    ? "Commercials and campaigns for brands and agencies."
    : content.description;
  const workLabel = content.secondaryLabel.trim().replace(/\s*[→↗]$/, "");
  const eyebrow = content.eyebrow.trim().toUpperCase() === "VISUAL ART DIRECTOR & SENIOR AI FILMMAKER · DUBAI"
    ? "VISUAL ART DIRECTOR & AI FILMMAKER · DUBAI"
    : content.eyebrow;
  return (
    <section className="hero hero--full-bleed">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            {eyebrow}
          </p>

          <h1 className="hero-title">{content.title}</h1>

          <p className="hero-description">{description}</p>

          <div className="hero-actions">
            <a className="primary-button" href={content.primaryUrl}>
              <span>{content.primaryLabel}</span>
            </a>

            <a className="secondary-link" href="#work">
              <span>{workLabel}</span>
              <span className="secondary-link-arrow" aria-hidden="true">→</span>
            </a>
          </div>

        </div>

        <div className="hero-media">
          <HeroShowreel src={content.media.url} poster={content.media.poster} />
        </div>
      </div>
    </section>
  );
}
