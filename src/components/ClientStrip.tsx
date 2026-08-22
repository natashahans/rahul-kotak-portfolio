import Image from "next/image";
import type { SiteContent } from "@/lib/content";

const sizes: Record<string, { width: number; height: number }> = {
  sospiro: { width: 120, height: 34 },
  "ramon bejar": { width: 140, height: 40 },
  "snowhite arabia": { width: 140, height: 44 },
  "doré": { width: 120, height: 43 },
  "christian provenzano": { width: 150, height: 88 },
};

export default function ClientStrip({ clients }: { clients: SiteContent["clients"] }) {
  return (
    <section className="client-strip">
      <p className="client-label">Helping 20+ brands stand out</p>

      <div className="client-grid">
        {clients.map((client) => {
          const size = sizes[client.name.toLowerCase()] ?? { width: 120, height: 40 };
          return (
          <div key={client.name} className={`client-logo client-logo-${client.name.toLowerCase().replaceAll(" ", "-")}`}>
            {client.logo ? (
              <Image
                src={client.logo}
                alt={client.name}
                width={size.width}
                height={size.height}
              />
            ) : (
              <span className="client-wordmark" aria-label={client.name}>{client.name}</span>
            )}
          </div>
        )})}
      </div>
    </section>
  );
}
