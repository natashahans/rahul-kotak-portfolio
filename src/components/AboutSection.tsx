import AboutPortrait from "./AboutPortrait";
import type { SiteContent } from "@/lib/content";

export default function AboutSection({ about, contact, copy }: Pick<SiteContent, "about" | "contact" | "copy">) {
  const availability = about.availability.flatMap(item =>
    /^working with 20\+ brands\s+dubai, uae\s+open to projects worldwide$/i.test(item.trim())
      ? ["Working with 20+ brands", "Dubai, UAE", "Open to projects worldwide"]
      : [item]
  );
  const details = availability.filter((item, index, items) => {
    const label = item.trim().toLowerCase();
    if (/^(based in )?dubai(, uae)?$/.test(label) && /\bdubai\b/i.test(about.lead)) return false;
    if (label === "open to projects worldwide" && items.some(value => value.trim().toLowerCase() === "available worldwide")) return false;
    return label && items.findIndex(value => value.trim().toLowerCase() === label) === index;
  });
  return (
    <section className="about-section" id="contact">
      <div className="about-intro">
        <p className="about-kicker">{about.kicker}</p>
        <h2>{about.title}</h2>
        <figure className="about-portrait">
          <AboutPortrait src={about.portrait} preview={about.portraitPreview} />
          <figcaption>{copy.portraitCaption}</figcaption>
        </figure>
      </div>
      <div className="about-details">
        <p className="about-lead">
          {about.lead}
        </p>
        <p>
          {about.body}
        </p>
        <div className="about-services" role="group" aria-label="Experience and availability">
          {details.map((item) => <span key={item}>{item}</span>)}
        </div>
        <a
          className="about-conversation"
          href={contact.instagram}
          target="_blank"
          rel="noreferrer"
        >
          {copy.instagramButton} <span aria-hidden="true">↗</span>
        </a>
        <div className="about-contact" aria-label="Contact Rahul Kotak">
          <a href={`mailto:${contact.email}`} aria-label="Email Rahul Kotak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3V6Zm0 1 9 7 9-7" /></svg></a>
          <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Rahul Kotak on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="Rahul Kotak on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5.5v.1M10 19v-6c0-2 1.2-4 3.7-4 2.3 0 3.3 1.6 3.3 4v6M10 10v9" /></svg></a>
        </div>
      </div>
    </section>
  );
}
