export default function AnnouncementBar({ message, href }: { message: string; href: string }) {
  return (
    <a className="announcement-bar" href={href} aria-label={message}>
      <span className="announcement-track" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index}>{message}</span>
        ))}
      </span>
      <span className="sr-only">{message}</span>
    </a>
  );
}
