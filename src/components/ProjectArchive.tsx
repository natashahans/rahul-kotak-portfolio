"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/content";

export default function ProjectArchive({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const [muted, setMuted] = useState<boolean[]>(projects.map(() => true));
  const [playing, setPlaying] = useState<boolean[]>(projects.map(() => false));
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const syncMutedState = () => setMuted(videos.current.map((video) => video?.muted ?? true));
    const claimSound = (event: Event) => {
      const active = (event as CustomEvent<HTMLVideoElement>).detail;
      videos.current.forEach((video) => {
        if (video && video !== active) video.muted = true;
      });
      syncMutedState();
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.intersectionRatio < 0.35 && !video.muted) video.muted = true;
      });
      syncMutedState();
    }, { threshold: [0, 0.35, 0.7] });

    videos.current.forEach((video) => video && observer.observe(video));
    window.addEventListener("portfolio:sound", claimSound);
    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio:sound", claimSound);
    };
  }, []);

  async function toggleSound(index: number) {
    const video = videos.current[index];
    if (!video) return;
    video.muted = !video.muted;
    if (video.paused) await video.play();
    if (!video.muted) window.dispatchEvent(new CustomEvent("portfolio:sound", { detail: video }));
    setMuted((current) => current.map((value, i) => i === index ? video.muted : value));
  }

  async function handleMediaClick(index: number) {
    const video = videos.current[index];
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      await video.play();
      window.dispatchEvent(new CustomEvent("portfolio:sound", { detail: video }));
      setMuted((current) => current.map((value, i) => i === index ? false : value));
    } else {
      video.pause();
    }
  }

  async function toggleMobileFullscreen(index: number) {
    const video = videos.current[index] as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
      webkitExitFullscreen?: () => void;
      webkitDisplayingFullscreen?: boolean;
    }) | null;
    if (!video) return;

    if (document.fullscreenElement) await document.exitFullscreen();
    else if (video.requestFullscreen) await video.requestFullscreen();
    else if (video.webkitEnterFullscreen) {
      if (video.webkitDisplayingFullscreen && video.webkitExitFullscreen) video.webkitExitFullscreen();
      else video.webkitEnterFullscreen();
    }
  }

  function renderProject(project: Project, index: number) {
    return (
      <article className={`archive-card ${project.shape}`} key={project.number}>
        <div className="archive-media" onClick={() => { void handleMediaClick(index); }}>
          <video
            ref={(node) => { videos.current[index] = node; }}
            src={project.media.url}
            poster={project.media.poster}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying((current) => current.map((value, i) => i === index ? true : value))}
            onPause={() => setPlaying((current) => current.map((value, i) => i === index ? false : value))}
            onError={(event) => {
              if (!event.currentTarget.src.endsWith("hero-video.mp4")) event.currentTarget.src = "/videos/hero-video.mp4";
            }}
          />
          <span className="archive-number">{project.number}</span>
          {!playing[index] && <span className="archive-mobile-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6V6Z" /></svg></span>}
          <button className="archive-mobile-fullscreen" type="button" aria-label={`View ${project.title} fullscreen`} onClick={(event) => { event.stopPropagation(); void toggleMobileFullscreen(index); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" /></svg>
          </button>
          <button className="archive-sound-cursor" type="button" aria-label={muted[index] ? `Turn sound on for ${project.title}` : `Turn sound off for ${project.title}`} onClick={(event) => { event.stopPropagation(); void toggleSound(index); }}>
            <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4Z"/>{muted[index] ? <path d="m17 9 4 4m0-4-4 4"/> : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>}</svg>
          </button>
        </div>
        <div className="archive-meta"><h3>{project.title}</h3><p>{project.discipline}</p></div>
      </article>
    );
  }

  return (
    <section ref={sectionRef} className="project-archive" aria-labelledby="archive-title">
      <header className="archive-header">
        <div>
          <p className="archive-kicker">More selected work</p>
          <h2 id="archive-title">More<br />commercial work.</h2>
        </div>
        <p>More product commercials, brand films and campaign work created for clients.</p>
      </header>

      <div className="archive-grid">
        {projects.slice(0, 4).map(renderProject)}
      </div>
      {projects.length > 4 && (
        <div className={`archive-extra-shell ${expanded ? "is-open" : ""}`} aria-hidden={!expanded} inert={!expanded}>
          <div className="archive-extra-inner">
            <div className="archive-grid archive-grid-extra">
              {projects.slice(4).map((project, index) => renderProject(project, index + 4))}
            </div>
          </div>
        </div>
      )}
      {projects.length > 4 && (
        <div className="archive-toggle-wrap">
          <button className="archive-toggle" type="button" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)}>
            {expanded ? "Show fewer projects" : `View ${projects.length - 4} more projects`}
          </button>
        </div>
      )}
    </section>
  );
}
