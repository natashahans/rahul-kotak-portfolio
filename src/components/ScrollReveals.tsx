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
    let context: gsap.Context | undefined;

    const createReveals = () => {
      if (context) return;
      context = gsap.context(() => {
        revealGroups.forEach(({selector, items, stagger}) => {
          const section = document.querySelector(selector);
          if (!section) return;
          const targets = section.querySelectorAll(items);
          if (!targets.length) return;

          gsap.fromTo(targets,
            {autoAlpha: 0, y: 24},
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.82,
              stagger,
              ease: "power3.out",
              clearProps: "opacity,visibility,transform",
              scrollTrigger: {
                trigger: section,
                start: "top 86%",
                once: true,
              },
            },
          );
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, document.body);
    };

    if (document.documentElement.dataset.portfolioReady === "true") createReveals();
    else window.addEventListener("portfolio:ready", createReveals, {once: true});

    return () => {
      window.removeEventListener("portfolio:ready", createReveals);
      context?.revert();
    };
  }, []);

  return null;
}
