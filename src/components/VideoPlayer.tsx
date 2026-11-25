"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoPlayer({
  src,
  poster,
  onSurfaceClick,
  startMuted = true,
}: {
  src: string;
  poster?: string;
  onSurfaceClick?: () => void;
  startMuted?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const suppressMuteClickUntil = useRef(0);

  // The hero is intended to autoplay, so the initial UI should
  // immediately show the pause icon.
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(startMuted);
  const [progress, setProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const updateProgress = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;

      setProgress((video.currentTime / video.duration) * 100);
    };

    const updatePlayingState = () => {
      setIsPlaying(!video.paused);
    };

    const updateFullscreenState = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const startVideo = async () => {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    const claimSound = (event: Event) => {
      const active = (event as CustomEvent<HTMLVideoElement>).detail;

      if (active !== video) {
        video.muted = true;
        setIsMuted(true);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        // Automatically mute the hero when it leaves the viewport.
        if (entry.intersectionRatio < 0.3 && !video.muted) {
          video.muted = true;
          setIsMuted(true);
        }
      },
      {
        threshold: [0, 0.3, 0.7],
      }
    );

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("play", updatePlayingState);
    video.addEventListener("pause", updatePlayingState);

    document.addEventListener(
      "fullscreenchange",
      updateFullscreenState
    );

    window.addEventListener("portfolio:sound", claimSound);

    visibilityObserver.observe(video);

    // Sync the controls with the video's current state.
    setIsPlaying(!video.paused);

    // Start immediately instead of waiting for the removed preloader.
    void startVideo();

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
      video.removeEventListener("play", updatePlayingState);
      video.removeEventListener("pause", updatePlayingState);

      document.removeEventListener(
        "fullscreenchange",
        updateFullscreenState
      );

      window.removeEventListener("portfolio:sound", claimSound);

      visibilityObserver.disconnect();
    };
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;

    if (!video.muted) {
      window.dispatchEvent(
        new CustomEvent("portfolio:sound", {
          detail: video,
        })
      );
    }

    setIsMuted(video.muted);
  }

  function handleMutePointerUp(
    event: React.PointerEvent<HTMLButtonElement>
  ) {
    if (event.pointerType === "mouse") return;

    event.preventDefault();
    event.stopPropagation();

    suppressMuteClickUntil.current = performance.now() + 500;

    toggleMute();
  }

  function handleMuteClick() {
    if (performance.now() < suppressMuteClickUntil.current) return;

    toggleMute();
  }

  function seekVideo(event: React.ChangeEvent<HTMLInputElement>) {
    const video = videoRef.current;
    const value = Number(event.target.value);

    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = (value / 100) * video.duration;

    setProgress(value);
  }

  async function enterFullscreen() {
    const video = videoRef.current as
      | (HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
          webkitExitFullscreen?: () => void;
          webkitDisplayingFullscreen?: boolean;
        })
      | null;

    if (!video) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        if (
          video.webkitDisplayingFullscreen &&
          video.webkitExitFullscreen
        ) {
          video.webkitExitFullscreen();
        } else {
          video.webkitEnterFullscreen();
        }
      }
    } catch {
      console.error("Fullscreen is unavailable.");
    }
  }

  return (
    <div className="video-player">
      <video
        ref={videoRef}
        className="hero-video"
        src={src}
        poster={poster}
        autoPlay
        muted={startMuted}
        loop
        playsInline
        preload="metadata"
        onClick={onSurfaceClick ?? togglePlayback}
      />

      <div className="video-shade" />

      <div className="video-controls">
        <button
          className="round-control"
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14M16 5v14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 6 9 6-9 6Z" />
            </svg>
          )}
        </button>

        <input
          className="video-range"
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          onChange={seekVideo}
          aria-label="Video progress"
          style={
            {
              "--progress": `${progress}%`,
            } as React.CSSProperties
          }
        />

        <button
          className="round-control hero-sound-control"
          type="button"
          onPointerUp={handleMutePointerUp}
          onClick={handleMuteClick}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 10v4h4l5 4V6L9 10H5Z" />

            {isMuted ? (
              <>
                <path d="m17 9 4 6" />
                <path d="m21 9-4 6" />
              </>
            ) : (
              <path d="M17 9c1.3 1.6 1.3 4.4 0 6" />
            )}
          </svg>
        </button>

        <button
          className="round-control"
          type="button"
          onClick={enterFullscreen}
          aria-label={
            isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}