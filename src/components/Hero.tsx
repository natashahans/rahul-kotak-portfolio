import { portraitScreen } from "@/lib/hero-screen";
import type { CSSProperties } from "react";
import HeroShowreel from "@/components/HeroShowreel";
import type { SiteContent } from "@/lib/content";

export default function Hero({ content }: { content: SiteContent["hero"] }) {
  return (
    <section className="hero hero--full-bleed hero--editorial">
      {content.media.mobilePoster && <link rel="preload" as="image" href={content.media.mobilePoster} media={portraitScreen} fetchPriority="high" />}
      {content.media.poster && <link rel="preload" as="image" href={content.media.poster} media="(orientation: landscape), (min-width: 761px) and (pointer: fine)" fetchPriority="high" />}
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            {content.eyebrow}
          </p>

          <h1 className="hero-title">{content.title}</h1>

          <p className="hero-description">{content.description}</p>

        </div>

        <div className="hero-media" style={{
          "--wide-preview": content.media.posterPreview ? `url("${content.media.posterPreview}")` : undefined,
          "--portrait-preview": content.media.mobilePreview ? `url("${content.media.mobilePreview}")` : undefined,
        } as CSSProperties}>
          <HeroShowreel key={content.media.url} src={content.media.url} mobileSrc={content.media.mobileUrl} poster={content.media.poster} mobilePoster={content.media.mobilePoster} />
        </div>
      </div>
    </section>
  );
}
