import type { PageCopy } from "@/lib/content";
import Image from "next/image";

export default function Footer({ copy, wordmark }: { wordmark: string; copy: PageCopy }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Image src={wordmark} alt="Rahul Kotak" width={120} height={32} />
        <a href="#top">
          {copy.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
