import type { PageCopy } from "@/lib/content";
import Image from "next/image";
import type { SiteContent } from "@/lib/content";

// Balance the area of wide wordmarks and compact emblems within each slot.
function logoWidth(ratio = 3.5) {
  const scale = Math.sqrt((ratio || 3.5) / 3.5);
  return Math.round(116 * Math.min(1.35, Math.max(0.44, scale)));
}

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
              <div
                className="client-logo-frame"
                style={{ width: logoWidth(client.aspectRatio) }}
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="(max-width: 760px) 132px, 157px"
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
