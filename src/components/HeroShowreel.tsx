"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroShowreel({ src, poster }: { src: string; poster?: string }) {
  const background = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    function claimSound(event: Event) {
      const active = event.target;
      if (!(active instanceof HTMLVideoElement) || active.paused || active.muted || !active.volume) return;
      document.querySelectorAll("video").forEach(video => {
        if (video !== active && !video.muted) video.muted = true;
      });
    }
    document.addEventListener("playing", claimSound, true);
    document.addEventListener("volumechange", claimSound, true);
    return () => {
      document.removeEventListener("playing", claimSound, true);
      document.removeEventListener("volumechange", claimSound, true);
    };
  }, []);

  return (
    <>
      <video ref={background} className="hero-background" poster={poster} autoPlay muted={muted} loop playsInline
        onVolumeChange={event => setMuted(event.currentTarget.muted)} disablePictureInPicture aria-hidden="true">
        {src === "/videos/hero-video.mp4" && (
          <source media="(max-width: 760px), (pointer: coarse)" src="/videos/hero-mobile.mp4" type="video/mp4" />
        )}
        <source src={src} />
      </video>
      <div className="video-shade" />
      <button type="button" className="reel-sound" aria-label={muted ? "Turn background sound on" : "Mute background sound"}
        onClick={() => {
          const video = background.current;
          if (!video) return;
          video.muted = !video.muted;
          setMuted(video.muted);
          void video.play().catch(() => { video.muted = true; setMuted(true); });
        }}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9v6m4-11v16m4-13v10m4-8v6" />
          {muted && <path d="m3 3 18 18" />}
        </svg>
      </button>
    </>
  );
}
