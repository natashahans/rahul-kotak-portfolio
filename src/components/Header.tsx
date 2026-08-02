export default function Header() {
  return (
    <header className="site-header">
      <a
        className="site-logo"
        href="/"
        aria-label="Rahul Kotak homepage"
      >
        <img
          src="/logos/rahul-logo.png"
          alt="Rahul Kotak"
          width={120}
          height={32}
        />
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#work" className="nav-link">
          Work
        </a>

        <a href="#contact" className="nav-link">
          Contact
        </a>
      </nav>
    </header>
  );
}