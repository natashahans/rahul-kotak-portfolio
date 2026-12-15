"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
  useEffect(() => {
    const services = document.querySelector<HTMLElement>(".services-section--index");
    if (!services) return;
    const touch = window.matchMedia("(max-width: 760px), (pointer: coarse), (hover: none)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => {
      const position = services.getBoundingClientRect().top / window.innerHeight;
      const progress = Math.max(0, Math.min(1, (0.9 - position) / 0.65));
      const eased = progress * progress * (3 - 2 * progress);
      services.style.setProperty("--services-darkness", String(eased));
      services.toggleAttribute("data-light", eased < 0.565);
    };
    const detach = () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      services.style.removeProperty("--services-darkness");
      services.removeAttribute("data-light");
    };
    const syncLayout = () => {
      detach();
      if (!touch.matches || !motion.matches) return;
      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
    };
    syncLayout();
    touch.addEventListener("change", syncLayout);
    motion.addEventListener("change", syncLayout);
    return () => {
      detach();
      touch.removeEventListener("change", syncLayout);
      motion.removeEventListener("change", syncLayout);
    };
  }, []);

  useEffect(() => {
    const intro = document.querySelector(".reel-intro");
    if (!intro || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      intro.classList.add("portfolio-arriving");
      observer.disconnect();
    });
    observer.observe(intro);
    return () => {
      observer.disconnect();
      intro.classList.remove("portfolio-arriving");
    };
  }, []);

  return null;
}
