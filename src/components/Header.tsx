"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const sections = [
  ["Portfolio", "#work"], ["Services", "#services-title"],
  ["Testimonials", "#testimonial-title"], ["About", "#contact"],
];

function Wordmark() {
  return <Image src="/logos/rahul-logo.png" alt="Rahul Kotak" width={120} height={32} priority />;
}

function MenuIcon() {
  return <span className="menu-glyph" aria-hidden="true"><i /><i /><i /></span>;
}

export default function Header({ contactUrl }: { contactUrl: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 761px)");
    const closeOnDesktop = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="reel-masthead">
      <a className="reel-logo" href="/" aria-label="Rahul Kotak homepage"><Wordmark /></a>
      <nav aria-label="Primary navigation">
        {sections.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
      </nav>
      <a className="masthead-contact" href={contactUrl}>Get in touch <b aria-hidden="true">›</b></a>
      <button className="masthead-toggle" aria-label="Open menu" {...{ commandfor: "portfolio-menu", command: "show-modal" }} aria-controls="portfolio-menu" aria-expanded={open}
        onClick={() => { menu.current?.showModal(); setOpen(true); }}>
        <MenuIcon />
      </button>
      <dialog id="portfolio-menu" data-lenis-prevent className="masthead-menu" ref={menu} aria-label="Navigation menu" onClose={() => setOpen(false)}>
        <div className="menu-top">
          <button aria-label="Close menu" {...{ commandfor: "portfolio-menu", command: "close" }} onClick={() => menu.current?.close()}><MenuIcon /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {[...sections, ["Get in touch", contactUrl]].map(([label, url]) =>
            <a key={label} href={url} onClick={() => menu.current?.close()}>{label}</a>)}
        </nav>
      </dialog>
    </header>
  );
}
