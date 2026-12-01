"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: false,
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.82,
    });

    const handleAnchorClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );

      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();

      const currentY = window.scrollY;
      const targetY =
        target.getBoundingClientRect().top + window.scrollY;

      const distance = Math.abs(targetY - currentY);

      // Short jumps stay quick.
      // Long jumps get progressively more time.
      const duration = Math.min(
        2.3,
        Math.max(1.05, 1.05 + distance / 4500)
      );

      // A menu link closes the dialog before this document click handler runs.
      syncMenuScroll();
      lenis.scrollTo(target, {
        duration,
        onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
          target.focus({ preventScroll: true });
        },
      });

      window.history.pushState(null, "", href);
    };

    const menu = document.querySelector<HTMLDialogElement>(".masthead-menu");
    const syncMenuScroll = () => {
      if (menu?.open) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const observer = new MutationObserver(syncMenuScroll);
    if (menu) {
      observer.observe(menu, { attributes: true, attributeFilter: ["open"] });
      syncMenuScroll();
    }

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}