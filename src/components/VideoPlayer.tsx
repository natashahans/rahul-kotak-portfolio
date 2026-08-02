"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const updateProgress = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;

      setProgress((video.currentTime / video.duration) * 100);
    };

    const updatePlayingState = () => setIsPlaying(!video.paused);

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("play", updatePlayingState);
    video.addEventListener("pause", updatePlayingState);

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
      video.removeEventListener("play", updatePlayingState);
      video.removeEventListener("pause", updatePlayingState);
    };
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
    }
  }

  function toggleMute() {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  function seekVideo(event: React.ChangeEvent<HTMLInputElement>) {
    const video = videoRef.current;
    const value = Number(event.target.value);

    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = (value / 100) * video.duration;
    setProgress(value);
  }

  async function enterFullscreen() {
    const player = videoRef.current?.parentElement;

    if (!player) return;

    try {
      await player.requestFullscreen();
    } catch {
      console.error("Fullscreen is unavailable.");
    }
  }

  return (
    <div className="video-player">
      <video
        ref={videoRef}
        className="hero-video"
        src="/videos/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <div className="video-shade" />

      <p className="video-caption">
        Every product deserves a world of its own.
      </p>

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
          style={{ "--progress": `${progress}%` } as React.CSSProperties}
        />

        <button
          className="round-control"
          type="button"
          onClick={toggleMute}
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
          aria-label="Enter fullscreen"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}