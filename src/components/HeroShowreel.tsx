"use client";

import { useRef, useState, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import VideoPlayer from "@/components/VideoPlayer";

function moveCursor(event: PointerEvent<HTMLElement>) {
  const surface = event.currentTarget;
  const badge = surface.querySelector<HTMLElement>(".hero-reel-cursor");
  if (!badge || !badge.offsetWidth) return;

  const bounds = surface.getBoundingClientRect();
  const width = surface.clientWidth;
  const height = surface.clientHeight;
  const insetX = badge.offsetWidth / 2 + 4;
  const insetY = badge.offsetHeight / 2 + 4;
  const x = ((event.clientX - bounds.left) / bounds.width) * width;
  const y = ((event.clientY - bounds.top) / bounds.height) * height;

  surface.style.setProperty("--reel-x", `${Math.max(insetX, Math.min(x, width - insetX))}px`);
  surface.style.setProperty("--reel-y", `${Math.max(insetY, Math.min(y, height - insetY))}px`);
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M5 3.3v9.4L13 8Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path d="m4 4 8 8m0-8-8 8" />
    </svg>
  );
}

export default function HeroShowreel({ src, poster }: { src: string; poster?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const background = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function openShowreel() {
    const player = dialog.current;
    if (!player || player.open) return;

    player.showModal();
    background.current?.pause();

    // Mount the player while the click still grants permission to play sound.
    flushSync(() => setOpen(true));
    const video = player.querySelector("video");
    if (video) {
      video.muted = false;
      void video.play().catch(() => {});
    }
  }

  function closeShowreel() {
    dialog.current?.close();
  }

  function resumeHero() {
    setOpen(false);
    void background.current?.play().catch(() => {});
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <video ref={background} className="hero-background" src={src} poster={poster} autoPlay muted loop playsInline aria-hidden="true" />
      <div className="video-shade" />
      <button ref={trigger} className="hero-reel-trigger" type="button" onClick={openShowreel} onPointerMove={moveCursor}>
        <span className="sr-only">Play showreel</span>
        <span className="hero-reel-cursor" aria-hidden="true">
          <PlayIcon />
          Play
        </span>
      </button>
      <dialog ref={dialog} className="hero-reel-dialog" aria-label="Showreel" onClose={resumeHero}>
        <button type="button" className="hero-reel-dismiss" aria-label="Close showreel" onClick={closeShowreel} autoFocus>
          <CloseIcon />
        </button>
        {open && (
          <div className="hero-reel-screen" onPointerMove={moveCursor}>
            <VideoPlayer src={src} poster={poster} startMuted={false} onSurfaceClick={closeShowreel} />
            <span className="hero-reel-cursor" aria-hidden="true">
              <CloseIcon />
              Close
            </span>
          </div>
        )}
      </dialog>
    </>
  );
}
