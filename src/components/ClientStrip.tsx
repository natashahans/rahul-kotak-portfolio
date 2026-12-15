import type { PageCopy } from "@/lib/content";
import Image from "next/image";
import type { SiteContent } from "@/lib/content";

export default function ClientStrip({
  clients,
  copy,
}: {
  clients: SiteContent["clients"];
  copy: PageCopy;
}) {
  return (
    <section className="client-strip">
      <p className="client-label">{copy.clientsHeading}</p>

      <div className="client-grid">
        {clients.map((client, index) => (
          <div key={client._key ?? index} className="client-logo">
            {client.logo ? (
              <div className="client-logo-frame">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="(max-width: 760px) 96px, 120px"
                />
              </div>
            ) : (
              <span className="client-wordmark">{client.name}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
