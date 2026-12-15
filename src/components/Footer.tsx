import type { PageCopy } from "@/lib/content";
import Image from "next/image";

export default function Footer({ copy, wordmark, email }: { email: string; wordmark: string; copy: PageCopy }) {
  return (
    <footer className="contact-footer">
      <div className="contact-footer-inner">
        <h2>{copy.footerHeading}</h2>
        <a className="footer-email" href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a>
        <div className="footer-signoff">
        <Image src={wordmark} alt="Rahul Kotak" width={120} height={32} />
        <a href="#top">
          {copy.backToTop} <span aria-hidden="true">↑</span>
        </a>
        </div>
      </div>
    </footer>
  );
}
