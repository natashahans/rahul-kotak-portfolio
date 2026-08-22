const message = "Available worldwide · Start a project ↗";

export default function AnnouncementBar() {
  return (
    <a className="announcement-bar" href="#contact" aria-label="Book a commercial project with Rahul Kotak">
      <span className="announcement-track" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index}>{message}</span>
        ))}
      </span>
      <span className="sr-only">{message}</span>
    </a>
  );
}
