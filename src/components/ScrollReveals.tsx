"use client";

import {useEffect} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

const revealGroups = [
  {selector: ".client-strip", items: ".client-label, .client-logo", stagger: 0.07},
  {selector: ".reel-intro", items: ".reel-kicker, h2, .reel-intro > p", stagger: 0.09},
  {selector: ".archive-header", items: ".archive-header > *", stagger: 0.1},
  {selector: ".project-archive > .archive-grid", items: ".archive-card", stagger: 0.1},
  {selector: ".services-header", items: ".services-header > *", stagger: 0.1},
  {selector: ".services-list", items: ".service-row, .services-scope", stagger: 0.09},
  {selector: ".testimonial-section", items: "header > *, .testimonial-grid blockquote", stagger: 0.1},
  {selector: ".about-section", items: ".about-kicker, .about-intro h2, .about-portrait, .about-details > *", stagger: 0.09},
] as const;

export default function ScrollReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      for (const {selector, items, stagger} of revealGroups) {
        const section = document.querySelector(selector);
        if (!section) continue;
        ScrollTrigger.batch(section.querySelectorAll<HTMLElement>(items), {
          start: "top 95%",
          once: true,
          onEnter: targets => gsap.fromTo(targets, {opacity: 0, y: 16}, {
            opacity: 1, y: 0, duration: 0.65, stagger, ease: "power3.out",
            clearProps: "opacity,transform", overwrite: "auto",
          }),
        });
      }
    }, document.body);
    return () => context.revert();
  }, []);

  return null;
}
