import Image from "next/image";

const clients = [
  {
    name: "Sospiro",
    logo: "/logos/sospiro-logo.png",
    width: 120,
    height: 34,
  },
  {
    name: "Ramon Bejar",
    logo: "/logos/ramon-bejar-logo.png",
    width: 140,
    height: 40,
  },
  {
    name: "Snowite Arabia",
    logo: "/logos/snowhite-logo.png",
    width: 140,
    height: 44,
  },
  {
    name: "Dore",
    logo: "/logos/dore-logo.png",
    width: 90,
    height: 24,
  },
];

export default function ClientStrip() {
  return (
    <section className="client-strip">
      <p className="client-label">Selected clients</p>

      <div className="client-grid">
        {clients.map((client) => (
          <div key={client.name} className="client-logo">
            <Image
              src={client.logo}
              alt={client.name}
              width={client.width}
              height={client.height}
            />
          </div>
        ))}
      </div>
    </section>
  );
}