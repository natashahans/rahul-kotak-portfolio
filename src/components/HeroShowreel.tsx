"use client";

import { useEffect, useRef, useState } from "react";

import { portraitScreen } from "@/lib/hero-screen";

export default function HeroShowreel({ src, mobileSrc, poster, mobilePoster }: { src: string; mobileSrc?: string; poster?: string; mobilePoster?: string }) {
  const background = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = background.current;
    if (video && !video.paused && video.readyState >= 2) setPlaying(true);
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

  const portraitVideo = mobileSrc || (src === "/videos/hero-video.mp4" ? "/videos/hero-mobile.mp4" : undefined);
  useEffect(() => {
    const video = background.current;
    if (!video) return;
    const screen = window.matchMedia(portraitScreen);
    const selectVideo = () => {
      const url = screen.matches && portraitVideo ? portraitVideo : src;
      const cover = screen.matches ? mobilePoster || poster : poster;
      if (cover) video.poster = cover;
      if (video.getAttribute("src") !== url) {
        setPlaying(false);
        video.src = url;
      }
    };
    selectVideo();
    screen.addEventListener("change", selectVideo);
    return () => screen.removeEventListener("change", selectVideo);
  }, [src, portraitVideo, poster, mobilePoster]);

  return (
    <>
      <video ref={background} className="hero-background" onLoadStart={() => setPlaying(false)} onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} autoPlay muted={muted} loop playsInline
        onVolumeChange={event => setMuted(event.currentTarget.muted)} disablePictureInPicture aria-hidden="true" />
      {!playing && <picture className="hero-loading-cover">
        <source media={portraitScreen} srcSet={mobilePoster} />
        <img src={poster} alt="" fetchPriority="high" />
      </picture>}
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
