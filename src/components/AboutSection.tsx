import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="about-section" id="contact">
      <div className="about-intro">
        <p className="about-kicker">About Rahul</p>
        <h2>Commercial vision.<br />Built end to end.</h2>
        <figure className="about-portrait">
          <Image
            src="/images/rahul-kotak-portrait.jpg"
            alt="Rahul Kotak"
            width={1200}
            height={1500}
            sizes="(max-width: 760px) 100vw, 38vw"
          />
          <figcaption>Rahul Kotak · Visual artist</figcaption>
        </figure>
      </div>
      <div className="about-details">
        <p className="about-lead">
          I’m Rahul Kotak, a Dubai-based Visual Art Director and Senior AI
          Filmmaker creating cinematic product advertising for international brands.
        </p>
        <p>
          I take every project from the first concept through to the final cut.
          Clients get polished, commercial-ready work—delivered faster and at a
          fraction of traditional production cost.
        </p>
        <div className="about-services" aria-label="Services">
          <span>Currently working with 20+ brands</span>
          <span>Based in Dubai</span>
          <span>Available worldwide</span>
        </div>
        <a
          className="about-conversation"
          href="https://www.instagram.com/rahulkotak.co/"
          target="_blank"
          rel="noreferrer"
        >
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
        <div className="about-contact" aria-label="Contact Rahul Kotak">
          <a href="mailto:rkotak99@gmail.com" aria-label="Email Rahul Kotak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3V6Zm0 1 9 7 9-7" /></svg></a>
          <a href="https://www.instagram.com/rahulkotak.co/" target="_blank" rel="noreferrer" aria-label="Rahul Kotak on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a>
          <a href="https://www.linkedin.com/in/rahul-kotak-398395331/" target="_blank" rel="noreferrer" aria-label="Rahul Kotak on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5.5v.1M10 19v-6c0-2 1.2-4 3.7-4 2.3 0 3.3 1.6 3.3 4v6M10 10v9" /></svg></a>
        </div>
      </div>
    </section>
  );
}
