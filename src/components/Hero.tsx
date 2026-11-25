import VideoPlayer from "@/components/VideoPlayer";
import type { SiteContent } from "@/lib/content";

function splitTitle(title: string) {
  if (title.trim().toLowerCase() === "cinematic product films for brands that move fast.") {
    return ["Cinematic product", "Films for brands", "That move fast."];
  }

  const words = title.trim().split(/\s+/);
  const target = Math.ceil(words.length / 3);
  return [words.slice(0, target), words.slice(target, target * 2), words.slice(target * 2)]
    .filter((line) => line.length)
    .map((line) => line.join(" "));
}

export default function Hero({ content }: { content: SiteContent["hero"] }) {
  const mobileTitleLines = splitTitle(content.title);
  const eyebrow = content.eyebrow.trim().toUpperCase() === "VISUAL ART DIRECTOR & SENIOR AI FILMMAKER · DUBAI"
    ? "VISUAL ART DIRECTOR & AI FILMMAKER · DUBAI"
    : content.eyebrow;
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            {eyebrow}
          </p>

          <h1 className="hero-title">
            <span className="hero-title-desktop">{content.title}</span>
            <span className="hero-title-mobile">{mobileTitleLines.map((line) => <i key={line}>{line}</i>)}</span>
          </h1>

          <p className="hero-description">
            {content.description}
          </p>

          <div className="hero-actions">
            <a className="primary-button" href={content.primaryUrl}>
              <span>{content.primaryLabel}</span>
            </a>

            <a className="secondary-link" href="#work">
              <span>{content.secondaryLabel}</span>
            </a>
          </div>

        </div>

        <div className="hero-media">
          <VideoPlayer src={content.media.url} poster={content.media.poster} />
        </div>
      </div>
    </section>
  );
}
