"use client";

import { useEffect } from "react";

export default function MobileBrowserColor() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const initialColor = meta.content;
    const mobile = matchMedia("(max-width: 760px), (pointer: coarse)");
    const viewport = window.visualViewport;
    let frame = 0;

    function reset() {
      meta!.content = initialColor;
      document.documentElement.style.removeProperty("--mobile-browser-color");
    }

    function update() {
      frame = 0;
      if (!mobile.matches) return;
      const y = (viewport?.height ?? window.innerHeight) - 1;
      const edge = document.elementFromPoint(window.innerWidth / 2, y);
      let section = edge?.closest("dialog[open], .hero, .home-content > *, .site-footer") ?? null;
      let color = initialColor;
      if (section && !section.matches(".hero, dialog")) {
        while (section && section !== document.body) {
          const background = getComputedStyle(section).backgroundColor;
          if (background !== "rgba(0, 0, 0, 0)" && background !== "transparent") {
            color = background;
            break;
          }
          section = section.parentElement;
        }
      }
      if (meta!.content !== color) meta!.content = color;
      document.documentElement.style.setProperty("--mobile-browser-color", color);
    }

    function schedule() {
      if (mobile.matches && !frame) frame = requestAnimationFrame(update);
    }
    function onModeChange() {
      if (mobile.matches) schedule();
      else reset();
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    mobile.addEventListener("change", onModeChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", onModeChange);
      reset();
    };
  }, []);
  return null;
}
