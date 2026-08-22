"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  { number: "05", file: "05", title: "Doré", type: "Fashion campaign · AI", shape: "portrait" },
  { number: "06", file: "06", title: "Riiffs Parfums", type: "Product visualization · CGI", shape: "landscape" },
  { number: "07", file: "07", title: "Zenith", type: "Fragrance film · CGI", shape: "landscape" },
  { number: "08", file: "08", title: "Snowhite Arabia", type: "Handcare commercial · AI", shape: "portrait" },
  { number: "09", file: "09", title: "Sospiro Mezzo", type: "Botanical product film · CGI", shape: "portrait" },
  { number: "10", file: "10", title: "Sospiro", type: "Brand campaign · AI", shape: "landscape" },
];

export default function ProjectArchive() {
  const sectionRef = useRef<HTMLElement>(null);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const [muted, setMuted] = useState<boolean[]>(projects.map(() => true));
  const [playing, setPlaying] = useState<boolean[]>(projects.map(() => false));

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
    const hideCursorOnScroll = () => sectionRef.current?.classList.add("archive-is-scrolling");
    window.addEventListener("scroll", hideCursorOnScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio:sound", claimSound);
      window.removeEventListener("scroll", hideCursorOnScroll);
    };
  }, []);

  function preview(index: number) {
    if (window.matchMedia("(max-width: 760px), (hover: none), (pointer: coarse)").matches) return;
    void videos.current[index]?.play();
    setPlaying((current) => current.map((value, i) => i === index ? true : value));
  }

  function stop(index: number) {
    if (window.matchMedia("(max-width: 760px), (hover: none), (pointer: coarse)").matches) return;
    const video = videos.current[index];
    if (!video) return;
    video.pause();
    video.muted = true;
    setPlaying((current) => current.map((value, i) => i === index ? false : value));
    setMuted((current) => current.map((value, i) => i === index ? true : value));
  }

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

    if (window.matchMedia("(max-width: 760px), (hover: none), (pointer: coarse)").matches) {
      if (video.paused) {
        video.muted = false;
        await video.play();
        window.dispatchEvent(new CustomEvent("portfolio:sound", { detail: video }));
      } else {
        video.pause();
      }
      setMuted((current) => current.map((value, i) => i === index ? video.muted : value));
      return;
    }

    await toggleSound(index);
  }

  function moveCursor(event: React.MouseEvent<HTMLDivElement>) {
    sectionRef.current?.classList.remove("archive-is-scrolling");
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--archive-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--archive-y", `${event.clientY - bounds.top}px`);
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
        {projects.map((project, index) => (
          <article className={`archive-card ${project.shape}`} key={project.number} onMouseEnter={() => preview(index)} onMouseLeave={() => stop(index)}>
            <div className="archive-media" onMouseMove={moveCursor} onClick={() => { void handleMediaClick(index); }}>
              <video
                ref={(node) => { videos.current[index] = node; }}
                src={`/videos/project-${project.file}.mp4`}
                poster={`/images/posters/project-${project.file}.jpg`}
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
              <span className="archive-sound-cursor" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4Z"/>{muted[index] ? <path d="m17 9 4 4m0-4-4 4"/> : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>}</svg>
                <i>{muted[index] ? "Sound on" : "Sound off"}</i>
              </span>
            </div>
            <div className="archive-meta"><h3>{project.title}</h3><p>{project.type}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
