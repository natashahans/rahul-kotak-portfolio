"use client";

import type { PageCopy } from "@/lib/content";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/content";

function prepareVideo(video: HTMLVideoElement) {
  if (!video.hasAttribute("src") && video.dataset.src) {
    video.src = video.dataset.src;
  }
}

export default function ScrollReel({ films, copy }: { films: Project[]; copy: PageCopy }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const manuallyPaused = useRef(new WeakSet<HTMLVideoElement>());
  const activeFilm = useRef<HTMLDivElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const cursor = useRef<HTMLSpanElement | null>(null);
  const activeIndex = useRef<number | null>(null);

  const [unavailableVideos, setUnavailableVideos] = useState<string[]>([]);
  const viewer = useRef<HTMLDialogElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);


  const [playing, setPlaying] = useState<boolean[]>(
    films.map(() => false)
  );

  const [muted, setMuted] = useState<boolean[]>(
    films.map(() => true)
  );

  useEffect(() => {
    const reel = sectionRef.current;
    if (!reel) return;
    const panels = reel.querySelectorAll<HTMLElement>(".film-panel");
    const second = panels[1];
    const stack = reel.querySelector<HTMLElement>(".film-stack");
    if (!panels.length || !stack) return;
    const last = panels[panels.length - 1];
    const frames = reel.querySelectorAll<HTMLElement>(".film-panel .film-button");
    const desktop = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const measureFrames = () => {
      frames.forEach(frame => frame.parentElement?.style.setProperty("--film-half-height", `${frame.offsetTop + frame.offsetHeight / 2}px`));
    };
    measureFrames();
    const observer = new ResizeObserver(() => { measureFrames(); updateTheme(); });
    frames.forEach(frame => observer.observe(frame));
    const lastFrame = last.querySelector(".film-button") ?? last;

    function updateTheme() {
      if (!desktop.matches) {
        reel?.removeAttribute("data-dark");
        reel?.style.removeProperty("--work-bg");
        return;
      }
      const viewportHeight = window.innerHeight;
      const top = stack!.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, (viewportHeight - top) / (viewportHeight * 0.8)));
      panels[0].style.setProperty("--film-scale", String(0.32 + progress * 0.68));
      let front = 0;
      frames.forEach((frame, index) => {
        const bounds = frame.getBoundingClientRect();
        if (bounds.top + bounds.height / 2 <= viewportHeight / 2 + 2) front = index;
      });
      panels.forEach((panel, index) => panel.toggleAttribute("data-covered", index < front));
      if (panels.length < 3) return;
      const frame = lastFrame.getBoundingClientRect();
      const frameCenter = frame.top + frame.height / 2;
      const fadeIn = (viewportHeight * 1.85 - second.getBoundingClientRect().top) / (viewportHeight * 0.52);
      const fadeOut = (frameCenter - viewportHeight * 0.52) / (viewportHeight * 0.38);
      const darkness = Math.max(0, Math.min(1, fadeIn, fadeOut));
      const shade = Math.round(255 - 250 * darkness);
      reel?.style.setProperty("--work-bg", `rgb(${shade} ${shade} ${shade})`);
      reel?.toggleAttribute("data-dark", darkness > 0.55);
    }
    function syncLayout() {
      window.removeEventListener("scroll", updateTheme);
      if (desktop.matches) window.addEventListener("scroll", updateTheme, { passive: true });
      updateTheme();
    }
    syncLayout();
    desktop.addEventListener("change", syncLayout);
    window.addEventListener("resize", updateTheme);
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
      desktop.removeEventListener("change", syncLayout);
      observer.disconnect();
      reel.removeAttribute("data-dark");
      reel.style.removeProperty("--work-bg");
    };
  }, [films.length]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateCursor = () => {
      const film = activeFilm.current;
      const label = cursor.current;

      if (film && label) {
        const element = document.elementFromPoint(
          pointer.current.x,
          pointer.current.y
        );

        label.style.opacity =
          element && film.contains(element)
            ? "1"
            : "0";
      }
    };

    window.addEventListener(
      "scroll",
      updateCursor,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateCursor
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateCursor
      );

      window.removeEventListener(
        "resize",
        updateCursor
      );
    };
  }, []);

  useEffect(() => {
    const syncMutedState = () => {
      setMuted(
        videos.current.map(
          (video) => video?.muted ?? true
        )
      );
    };

    const claimSound = (event: Event) => {
      const active = (
        event as CustomEvent<HTMLVideoElement>
      ).detail;

      videos.current.forEach((video) => {
        if (video && video !== active) {
          video.muted = true;
        }
      });

      syncMutedState();
    };

    const preloadObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const video = entry.target as HTMLVideoElement;
        if (video.dataset.poster) video.poster = video.dataset.poster;
        prepareVideo(video);
        preloadObserver.unobserve(video);
      }
    }, { rootMargin: "320px 0px" });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video =
            entry.target as HTMLVideoElement;

          if (entry.intersectionRatio >= 0.35) {
            prepareVideo(video);
            if (video.paused && !manuallyPaused.current.has(video) && !viewer.current?.open) {
              // A browser may require a tap. The play control remains available.
              void video.play().catch(() => {});
            }
          } else if (!entry.isIntersecting) {
            video.muted = true;
            video.pause();
          } else if (!video.muted) {
            video.muted = true;
          }
        });

        syncMutedState();
      },
      {
        threshold: [0, 0.35],
      }
    );

    videos.current.forEach((video) => {
      if (video) {
        preloadObserver.observe(video);
        observer.observe(video);
      }
    });

    window.addEventListener(
      "portfolio:sound",
      claimSound
    );

    return () => {
      preloadObserver.disconnect();
      observer.disconnect();

      window.removeEventListener(
        "portfolio:sound",
        claimSound
      );
    };
  }, [films]);

  async function toggle(index: number) {
    const video = videos.current[index];

    if (!video) return;

    if (video.paused) {
      manuallyPaused.current.delete(video);
      prepareVideo(video);
      if (video.error) video.load();
      try {
        await video.play();
      } catch {
        setPlaying(current => current.map((value, i) => i === index ? false : value));
        return;
      }
    } else {
      manuallyPaused.current.add(video);
      video.pause();
    }

    if (
      activeIndex.current === index &&
      cursor.current
    ) {
      cursor.current.textContent =
        video.paused ? "Play" : "Pause";
    }

    setPlaying((current) =>
      current.map((value, i) =>
        i === index
          ? !video.paused
          : value
      )
    );
  }

  function toggleSound(index: number) {
    const video = videos.current[index];

    if (!video) return;

    video.muted = !video.muted;

    if (!video.muted) {
      window.dispatchEvent(
        new CustomEvent("portfolio:sound", {
          detail: video,
        })
      );
    }

    setMuted((current) =>
      current.map((value, i) =>
        i === index
          ? video.muted
          : value
      )
    );
  }

  async function expandFilm(index: number) {
    const video = videos.current[index] as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | null;
    if (!video) return;

    function restoreControls() {
      if (document.fullscreenElement === video || !video) return;
      video.controls = false;
      video.removeEventListener("webkitendfullscreen", restoreControls);
      document.removeEventListener("fullscreenchange", restoreControls);
    }

    video.controls = true;
    document.addEventListener("fullscreenchange", restoreControls);
    video.addEventListener("webkitendfullscreen", restoreControls);
    function openViewer() {
      restoreControls();
      video?.pause();
      setExpandedIndex(index);
      viewer.current?.showModal();
    }
    try {
      if (document.fullscreenEnabled && video.requestFullscreen) {
        await video.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else {
        openViewer();
      }
    } catch {
      openViewer();
    }
  }

  function moveCursor(
    index: number,
    event: React.MouseEvent<HTMLDivElement>
  ) {
    pointer.current = {
      x: event.clientX,
      y: event.clientY,
    };

    activeFilm.current =
      event.currentTarget;

    activeIndex.current = index;

    if (cursor.current) {
      cursor.current.style.left =
        `${event.clientX}px`;

      cursor.current.style.top =
        `${event.clientY}px`;

      cursor.current.style.opacity = "1";

      cursor.current.textContent =
        videos.current[index]?.paused
          ? "Play"
          : "Pause";
    }
  }

  function leaveCursor() {
    activeFilm.current = null;
    activeIndex.current = null;

    if (cursor.current) {
      cursor.current.style.opacity = "0";
    }
  }

  return (
    <section
      ref={sectionRef}
      className="scroll-reel"
      id="work"
      aria-labelledby="films-heading"
    >
      <dialog ref={viewer} className="film-viewer" aria-label="Expanded film"
        onClose={() => setExpandedIndex(null)}>
        <button type="button" aria-label="Close expanded film" onClick={() => viewer.current?.close()}>×</button>
        {expandedIndex !== null && <video controls autoPlay playsInline
          src={films[expandedIndex].media.url}
          poster={films[expandedIndex].media.poster}
          onLoadedData={event => { event.currentTarget.muted = videos.current[expandedIndex]?.muted ?? true; }}
          onLoadedMetadata={event => {
            event.currentTarget.currentTime = videos.current[expandedIndex]?.currentTime ?? 0;
          }}
          onTimeUpdate={event => {
            const inline = videos.current[expandedIndex];
            if (inline && Math.abs(inline.currentTime - event.currentTarget.currentTime) > 1)
              inline.currentTime = event.currentTarget.currentTime;
          }}
        />}
      </dialog>
      <span
        ref={cursor}
        className="global-film-cursor"
        aria-hidden="true"
      >
        Pause
      </span>

      <header className="reel-intro">
        <div>
          <h2 id="films-heading">
            {copy.workHeading}
          </h2>
        </div>

        <p>
          {copy.workHint}
        </p>
      </header>

      <div className="film-stack">
        {films.map((film, index) => {
          const playable = Boolean(film.media.url);
          const filmLabel = `${film.title}, film ${index + 1} of ${films.length}`;

          return (
            <article
              key={`${film.title}-${index}`}
              className={`film-panel film-panel-${
                index + 1
              }`}
            >
              <div
                className={playable ? "film-button" : "film-button film-button--poster"}
                onMouseEnter={playable ? (event) =>
                  moveCursor(index, event) : undefined
                }
                onMouseMove={playable ? (event) =>
                  moveCursor(index, event) : undefined
                }
                onMouseLeave={leaveCursor}
              >
                {playable ? (
                  <video
                    ref={(node) => {
                      videos.current[index] = node;
                    }}
                    data-src={film.media.url}
                    data-poster={film.media.poster}
                    onVolumeChange={event => {
                      const value = event.currentTarget.muted;
                      setMuted(current => current.map((previous, i) => i === index ? value : previous));
                    }}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onPlaying={() => setUnavailableVideos(current => current.filter(url => url !== film.media.url))}
                    onPlay={() => setPlaying(current => current.map((value, i) => i === index || value))}
                    onPause={() => setPlaying(current => current.map((value, i) => i !== index && value))}
                    onError={() => {
                      setPlaying(current => current.map((value, i) => i === index ? false : value));
                      leaveCursor();
                      setUnavailableVideos((current) => current.includes(film.media.url)
                        ? current
                        : [...current, film.media.url]);
                    }}
                    onClick={() => {
                      if (!videos.current[index]?.controls) void toggle(index);
                    }}
                  />
                ) : film.media.poster && (
                  <Image src={film.media.poster} alt="" fill sizes="(max-width: 760px) 100vw, 1200px" />
                )}

                <span className="film-shade" />

                {playable && (
                  <button className="film-expand" type="button"
                    aria-label={`View ${filmLabel} fullscreen`}
                    onClick={() => void expandFilm(index)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
                    </svg>
                  </button>
                )}

                <span className="film-topline">
                  <i>
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}{" "}
                    /{" "}
                    {String(films.length).padStart(
                      2,
                      "0"
                    )}
                  </i>
                </span>

                <span className="film-copy">
                  <strong>
                    {film.title}
                  </strong>

                  <i>
                    {film.discipline}
                  </i>
                </span>

                {playable && (
                  <span
                    className="film-controls"
                    onMouseEnter={leaveCursor}
                    onMouseMove={(event) =>
                      event.stopPropagation()
                    }
                  >
                    <button
                      className="film-control sound-control"
                      type="button"
                      aria-label={
                        muted[index]
                          ? `Turn sound on for ${filmLabel}`
                          : `Mute ${filmLabel}`
                      }
                      onClick={() =>
                        toggleSound(index)
                      }
                    >
                      {muted[index] ? (
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M4 9v6h4l5 4V5L8 9H4Z" />
                          <path d="m17 9 4 4m0-4-4 4" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M4 9v6h4l5 4V5L8 9H4Z" />
                          <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
                        </svg>
                      )}
                    </button>

                    <button
                      className="film-control"
                      type="button"
                      aria-label={
                        playing[index]
                          ? `Pause ${filmLabel}`
                          : `${unavailableVideos.includes(film.media.url) ? "Retry" : "Play"} ${filmLabel}`
                      }
                      onClick={() => {
                        void toggle(index);
                      }}
                    >
                      {playing[index] ? (
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M8 6v12M16 6v12" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="m9 6 9 6-9 6V6Z" />
                        </svg>
                      )}
                    </button>
                  </span>
                )}
              </div>

              <div className="film-copy-mobile">
                <strong>
                  {film.title}
                </strong>

                <i>
                  {film.discipline}
                </i>
              </div>
            </article>
          );
        })}
      </div>

      <div className="reel-outro">
        <span>
          {copy.workOutro}
        </span>

        <a href="#contact">
          {copy.workContactLabel}
        </a>
      </div>
    </section>
  );
}
