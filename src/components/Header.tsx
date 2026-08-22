import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <Link
        className="site-logo"
        href="/"
        aria-label="Rahul Kotak homepage"
      >
        <Image
          src="/logos/rahul-logo.png"
          alt="Rahul Kotak"
          width={120}
          height={32}
          priority
        />
      </Link>

      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#work" className="nav-link">
          <span className="nav-label"><span>Work</span><span aria-hidden="true">Work</span></span>
        </a>

        <a href="#contact" className="nav-link">
          <span className="nav-label"><span>Contact</span><span aria-hidden="true">Contact</span></span>
        </a>
      </nav>
    </header>
  );
}
