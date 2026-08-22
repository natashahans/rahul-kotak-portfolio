import type { SiteContent } from "@/lib/content";

export default function ServicesSection({ services }: { services: SiteContent["services"] }) {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <header className="services-header">
        <p>Commercial services</p>
        <h2 id="services-title">Commercial<br />production services.</h2>
      </header>
      <div className="services-list">
        {services.map((service) => (
          <article className="service-row" key={service.number}>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
        <p className="services-scope">
          One production partner—from concept and art direction to final delivery.
        </p>
      </div>
    </section>
  );
}
