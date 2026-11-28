"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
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
