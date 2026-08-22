const process = [
  ["01", "Concept & art direction", "The central idea, story and visual language."],
  ["02", "Character design", "Consistent, believable subjects built for the campaign."],
  ["03", "Asset creation", "Every product detail, material and texture developed with intent."],
  ["04", "World-building", "A distinct environment designed around the brand."],
  ["05", "Visual development", "AI, CGI and 3D brought together frame by frame."],
  ["06", "Final cut", "Polished, formatted and delivered commercial-ready."],
];

export default function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <header className="process-header">
        <p>End-to-end production</p>
        <h2 id="process-title">One vision.<br />Every frame.</h2>
        <span>From the first idea to the final commercial, every stage stays under one creative direction.</span>
      </header>
      <ol className="process-list">
        {process.map(([number, title, description]) => (
          <li key={number}>
            <span>{number}</span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
