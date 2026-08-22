const services = [
  ["01", "Product commercials", "Cinematic product films designed for launch, paid media and social."],
  ["02", "Brand films", "Complete visual stories shaped around the brand and its audience."],
  ["03", "Campaigns", "A connected system of campaign films and stills across every channel."],
];

export default function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <header className="services-header">
        <p>Commercial services</p>
        <h2 id="services-title">Commercial<br />production services.</h2>
      </header>
      <div className="services-list">
        {services.map(([number, title, description]) => (
          <article className="service-row" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
        <p className="services-scope">
          One production partner—from concept and art direction to final delivery.
        </p>
      </div>
    </section>
  );
}
