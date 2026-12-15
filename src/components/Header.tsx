"use client";

import type { PageCopy } from "@/lib/content";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function Wordmark({ wordmark }: { wordmark: string }) {
  return <Image src={wordmark} alt="Rahul Kotak" width={120} height={32} priority />;
}

function MenuIcon() {
  return <span className="menu-glyph" aria-hidden="true"><i /><i /><i /></span>;
}

function highlightLink(link: HTMLAnchorElement) {
  const nav = link.parentElement;
  if (!nav) return;
  nav.style.setProperty("--highlight-left", `${link.offsetLeft - 12}px`);
  nav.style.setProperty("--highlight-width", `${link.offsetWidth + 24}px`);
  nav.dataset.highlight = "visible";
}

export default function Header({ contactLabel, contactUrl, copy, wordmark }: { wordmark: string; contactLabel: string; contactUrl: string; copy: PageCopy }) {
  const sections = [
    [copy.portfolioNav, "#work"], [copy.servicesNav, "#services-title"],
    [copy.testimonialsNav, "#testimonial-title"], [copy.aboutNav, "#contact"],
  ];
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
      <Link className="reel-logo" href="/" aria-label="Rahul Kotak homepage"><Wordmark wordmark={wordmark} /></Link>
      <nav
        aria-label="Primary navigation"
        className="sliding-nav"
        onPointerLeave={event => { delete event.currentTarget.dataset.highlight; }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) delete event.currentTarget.dataset.highlight;
        }}
      >
        {sections.map(([label, url]) => (
          <a
            key={url}
            href={url}
            onPointerEnter={event => {
              if (event.pointerType !== "touch") highlightLink(event.currentTarget);
            }}
            onFocus={event => highlightLink(event.currentTarget)}
          >{label}</a>
        ))}
      </nav>
      <a className="masthead-contact" href={contactUrl}>
        {contactLabel}
        <svg className="masthead-contact-icon" viewBox="0 0 22 22" width="22" height="22" aria-hidden="true" focusable="false">
          <path d="m7 7 8 4-8 4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      </a>
      <button className="masthead-toggle" aria-label="Open menu" {...{ commandfor: "portfolio-menu", command: "show-modal" }} aria-controls="portfolio-menu" aria-expanded={open}
        onClick={() => { menu.current?.showModal(); setOpen(true); }}>
        <MenuIcon />
      </button>
      <dialog id="portfolio-menu" data-lenis-prevent className="masthead-menu" ref={menu} aria-label="Navigation menu" onClose={() => setOpen(false)}>
        <div className="menu-top">
          <button aria-label="Close menu" {...{ commandfor: "portfolio-menu", command: "close" }} onClick={() => menu.current?.close()}><MenuIcon /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {[...sections, [contactLabel, contactUrl]].map(([label, url], index) =>
            <a key={index} href={url} onClick={() => menu.current?.close()}>{label}</a>)}
        </nav>
      </dialog>
    </header>
  );
}
