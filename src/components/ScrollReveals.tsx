"use client";

import {useEffect} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

const revealGroups = [
  {selector: ".client-strip", items: ".client-label, .client-logo", stagger: 0.2},
  {selector: ".reel-intro", items: "h2, .reel-intro > p", stagger: 0.22},
  {selector: ".archive-header", items: ".archive-header > *", stagger: 0.24},
  {selector: ".project-archive > .archive-grid", items: ".archive-card", stagger: 0.24},
  {selector: ".services-header", items: ".services-header > *", stagger: 0.24},
  {selector: ".services-list", items: ".service-row, .services-scope", stagger: 0.22},
  {selector: ".testimonial-section", items: "header > *, .testimonial-grid blockquote", stagger: 0.24},
  {selector: ".about-section", items: ".about-kicker, .about-intro h2, .about-portrait, .about-details > *", stagger: 0.22},
] as const;

export default function ScrollReveals() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      for (const {selector, items, stagger} of revealGroups) {
        const section = document.querySelector(selector);
        if (!section) continue;
        const elements = Array.from(section.querySelectorAll<HTMLElement>(items))
          .filter(element => element.getBoundingClientRect().top >= window.innerHeight);
        gsap.set(elements, {clipPath: "inset(100% -4px -4px)", y: 14});
        ScrollTrigger.batch(elements, {
          start: "top bottom",
          interval: 0.06,
          once: true,
          onEnter: targets => gsap.to(targets, {
            clipPath: "inset(-4px)", y: 0, duration: 1.35, stagger, ease: "sine.inOut",
            clearProps: "clipPath,transform", overwrite: "auto",
          }),
        });
      }
    });
    return () => motion.revert();
  }, []);

  return null;
}
