import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Image src="/logos/rahul-logo.png" alt="Rahul Kotak" width={120} height={32} />
        <a href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
