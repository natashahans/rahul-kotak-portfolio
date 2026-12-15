import type { PageCopy } from "@/lib/content";
import Image from "next/image";
import type { SiteContent } from "@/lib/content";

const serviceStills = new Map([
  ["product commercials", "/images/services/project-02.jpg"],
  ["creative direction", "/images/services/project-03.jpg"],
  ["campaign photos", "/images/services/project-05.jpg"],
  ["consistent content", "/images/services/project-09.jpg"],
]);

export default function ServicesSection({ services, copy }: { services: SiteContent["services"]; copy: PageCopy }) {
  return (
    <section className="services-section services-section--index" aria-labelledby="services-title">
      <div className="services-index-inner">
        <header className="services-header">
          <p>{copy.servicesLabel}</p>
          <h2 id="services-title">{copy.servicesHeading}</h2>
        </header>
        <div className="services-list">
          {services.map((service) => {
            const still = service.still || serviceStills.get((service.title ?? "").trim().toLowerCase());

            return (
              <article className="service-row" key={service._key ?? service.number}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                {still && (
                  <div className="service-still">
                    <Image src={still} alt="" fill sizes="(max-width: 760px) 24vw, 112px" />
                  </div>
                )}
                <p>{service.description}</p>
              </article>
            );
          })}
          <p className="services-scope">
            {copy.servicesNote}
          </p>
        </div>
      </div>
    </section>
  );
}
