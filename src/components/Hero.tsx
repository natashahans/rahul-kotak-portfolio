import Header from "@/components/Header";
import VideoPlayer from "@/components/VideoPlayer";

export default function Hero() {
  return (
    <section className="hero">
      <Header />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            NEXT-GEN COMMERCIAL CREATIVE
          </p>

          <h1 className="hero-title">
            Cinematic
            <br />
            visuals for brands
            <br />
            that move fast.
          </h1>

          <p className="hero-description">
            Commercial videos, ad films, and campaigns for brands and
            agencies — built at AI speed, at a fraction of traditional
            cost.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#contact">
              <span>Start a project</span>
            </a>

            <a className="secondary-link" href="#work">
              <span>See the work →</span>
            </a>
          </div>

          <p className="hero-meta">
            CGI · 3D · Visual direction · Available worldwide
          </p>
        </div>

        <div className="hero-media">
          <VideoPlayer />
        </div>
      </div>
    </section>
  );
}