"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = root.current;
    if (!overlay) return;

    const revealPortfolio = () => {
      document.documentElement.dataset.portfolioReady = "true";
      window.dispatchEvent(new Event("portfolio:ready"));
    };

    // Deep links are destinations, not a fresh homepage entrance. Keep them direct.
    if (window.location.hash) {
      overlay.remove();
      revealPortfolio();
      requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ block: "start" });
      });
      return;
    }

    // A true homepage reload always begins with the opening frame and the hero.
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      revealPortfolio();
      overlay.remove();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let scrollingRestored = false;
    const restoreScrolling = () => {
      if (scrollingRestored) return;
      scrollingRestored = true;
      document.body.style.overflow = previousOverflow;
    };

    let context: gsap.Context | undefined;
    let started = false;
    let minimumElapsed = false;
    let heroReady = document.documentElement.dataset.heroMediaReady === "true";

    const startReveal = () => {
      if (started) return;
      started = true;
      window.removeEventListener("portfolio:hero-ready", handleHeroReady);
      clearTimeout(minimumTimer);
      clearTimeout(safetyTimer);

      context = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            restoreScrolling();
            revealPortfolio();
            overlay.remove();
          },
        });

        timeline
          .to({}, { duration: 0.15 })
          .to(".preloader-content", { opacity: 0, filter: "blur(6px)", duration: 0.32, ease: "power2.in" })
          .call(restoreScrolling)
          .to(overlay, { autoAlpha: 0, duration: 0.42, ease: "power2.inOut" }, "-=0.08")
          .from(document.querySelectorAll(".hero-inner > *"), { opacity: 0, stagger: 0.04, duration: 0.42 }, "-=0.34");
      }, overlay);
    };

    const revealWhenReady = () => {
      if (minimumElapsed && heroReady) startReveal();
    };

    function handleHeroReady() {
      heroReady = true;
      revealWhenReady();
    }

    window.addEventListener("portfolio:hero-ready", handleHeroReady);
    const minimumTimer = window.setTimeout(() => {
      minimumElapsed = true;
      revealWhenReady();
    }, 850);
    // The poster is enough to reveal the page; never wait on mobile video buffering.
    const safetyTimer = window.setTimeout(startReveal, 1750);

    return () => {
      window.removeEventListener("portfolio:hero-ready", handleHeroReady);
      clearTimeout(minimumTimer);
      clearTimeout(safetyTimer);
      context?.revert();
      restoreScrolling();
    };
  }, []);

  return (
    <div ref={root} className="preloader" role="status" aria-label="Loading Rahul Kotak portfolio">
      <div className="preloader-content">
        <div className="preloader-name">RAHUL KOTAK</div>
      </div>
    </div>
  );
}
