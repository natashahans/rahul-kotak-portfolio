"use client";

import { useEffect } from "react";

const revealItems = [
  ".client-label", ".client-logo", ".reel-intro h2", ".reel-intro > p",
  ".film-copy", ".film-copy-mobile", ".archive-header > *", ".archive-card",
  ".services-header > *", ".service-row", ".services-scope",
  ".testimonial-section header > *", ".testimonial-grid blockquote",
  ".about-intro > *", ".about-details > *", ".site-footer-inner > *",
].join(", ");

export default function ScrollReveals() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        element.style.setProperty("--arrival-delay", Math.min(index++, 3) * 100 + "ms");
        element.classList.add("portfolio-arriving");
      }
    });
    const elements = document.querySelectorAll<HTMLElement>(revealItems);
    elements.forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach(element => {
        element.classList.remove("portfolio-arriving");
        element.style.removeProperty("--arrival-delay");
      });
    };
  }, []);

  return null;
}
