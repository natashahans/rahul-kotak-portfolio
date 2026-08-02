const items = Array.from(
  { length: 10 },
  () => "START A PROJECT WITH US — GET IN TOUCH"
);

export default function FixedTicker() {
  return (
    <div className="fixed-ticker">
      <div className="ticker-track">
        {[...items, ...items].map((item, index) => (
          <span className="ticker-item" key={index}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}