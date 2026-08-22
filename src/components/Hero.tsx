import VideoPlayer from "@/components/VideoPlayer";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            VISUAL ART DIRECTOR &amp; SENIOR AI FILMMAKER · DUBAI
          </p>

          <h1 className="hero-title">
            <span className="hero-title-desktop">Cinematic product<br />films for brands<br />that move fast.</span>
            <span className="hero-title-mobile"><i>Cinematic product films</i><i>For brands that move fast.</i></span>
          </h1>

          <p className="hero-description">
            Product commercials, brand films and campaigns—created with AI and 3D.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#contact">
              <span>Book a call</span>
            </a>

            <a className="secondary-link" href="#work">
              <span>View work →</span>
            </a>
          </div>

        </div>

        <div className="hero-media">
          <VideoPlayer />
        </div>
      </div>
    </section>
  );
}
