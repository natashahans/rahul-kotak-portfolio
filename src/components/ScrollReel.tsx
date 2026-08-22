"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/content";

export default function ScrollReel({ films }: { films: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const activeFilm = useRef<HTMLDivElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const cursor = useRef<HTMLSpanElement | null>(null);
  const activeIndex = useRef<number | null>(null);

  const [playing, setPlaying] = useState<boolean[]>(
    films.map(() => true)
  );

  const [muted, setMuted] = useState<boolean[]>(
    films.map(() => true)
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;

    const smoothstep = (
      start: number,
      end: number,
      value: number
    ) => {
      const amount = Math.min(
        1,
        Math.max(0, (value - start) / (end - start))
      );

      return amount * amount * (3 - 2 * amount);
    };

    const updateTheme = () => {
      frame = 0;

      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;

      const filmPanels =
        section.querySelectorAll<HTMLElement>(".film-panel");

      const lastPanel =
        filmPanels[filmPanels.length - 1];

      const lastTop =
        sectionTop + (lastPanel?.offsetTop ?? 0);

      const lastHeight =
        lastPanel?.offsetHeight ?? window.innerHeight;

      const isCompact = window.innerWidth <= 760;

      const fadeStart = isCompact
        ? sectionTop - window.innerHeight * 0.94
        : sectionTop - window.innerHeight * 0.38;

      const fadeEnd = isCompact
        ? sectionTop - window.innerHeight * 0.66
        : sectionTop - window.innerHeight * 0.04;

      const fadeIn = smoothstep(
        fadeStart,
        fadeEnd,
        window.scrollY
      );

      const fadeOut =
        1 -
        smoothstep(
          lastTop + lastHeight * 0.2,
          lastTop + lastHeight * 0.68,
          window.scrollY
        );

      const darkness = Math.min(fadeIn, fadeOut);

      const background = Math.round(
        255 - darkness * 249
      );

      const foreground = Math.round(
        23 + darkness * 221
      );

      section.style.setProperty(
        "--work-bg",
        `rgb(${background} ${background} ${background})`
      );

      section.style.setProperty(
        "--work-fg",
        `rgb(${foreground} ${foreground} ${foreground})`
      );

      section.style.setProperty(
        "--work-muted",
        `rgb(${foreground} ${foreground} ${foreground} / 58%)`
      );
    };

    const requestUpdate = () => {
      if (!frame) {
        frame = requestAnimationFrame(updateTheme);
      }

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

    updateTheme();

    window.addEventListener(
      "scroll",
      requestUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      requestUpdate
    );

    return () => {
      window.removeEventListener(
        "scroll",
        requestUpdate
      );

      window.removeEventListener(
        "resize",
        requestUpdate
      );

      if (frame) {
        cancelAnimationFrame(frame);
      }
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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video =
            entry.target as HTMLVideoElement;

          if (
            entry.intersectionRatio < 0.35 &&
            !video.muted
          ) {
            video.muted = true;
          }
        });

        syncMutedState();
      },
      {
        threshold: [0, 0.35, 0.7],
      }
    );

    videos.current.forEach((video) => {
      if (video) {
        observer.observe(video);
      }
    });

    window.addEventListener(
      "portfolio:sound",
      claimSound
    );

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "portfolio:sound",
        claimSound
      );
    };
  }, []);

  async function toggle(index: number) {
    const video = videos.current[index];

    if (!video) return;

    if (video.paused) {
      await video.play();
    } else {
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
      aria-label="Selected work"
    >
      <span
        ref={cursor}
        className="global-film-cursor"
        aria-hidden="true"
      >
        Pause
      </span>

      <header className="reel-intro">
        <div>
          <p className="reel-kicker">
            Selected work
          </p>

          <h2>
            A selection of
            <br />
            recent films.
          </h2>
        </div>

        <p>
          Scroll to explore · Click any film to pause
        </p>
      </header>

      <div className="film-stack">
        {films.map((film, index) => (
          <article
            key={`${film.title}-${index}`}
            className={`film-panel film-panel-${
              index + 1
            }`}
          >
            <div
              className="film-button"
              onMouseEnter={(event) =>
                moveCursor(index, event)
              }
              onMouseMove={(event) =>
                moveCursor(index, event)
              }
              onMouseLeave={leaveCursor}
            >
              <video
                ref={(node) => {
                  videos.current[index] = node;
                }}
                src={film.media.url}
                poster={film.media.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onError={(event) => {
                  if (
                    !event.currentTarget.src.endsWith(
                      "hero-video.mp4"
                    )
                  ) {
                    event.currentTarget.src =
                      "/videos/hero-video.mp4";
                  }
                }}
                onClick={() => {
                  void toggle(index);
                }}
              />

              <span className="film-shade" />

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
                      ? "Turn sound on"
                      : "Turn sound off"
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
                      ? "Pause film"
                      : "Play film"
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
        ))}
      </div>

      <div className="reel-outro">
        <span>
          More work available on request.
        </span>

        <a href="#contact">
          Start a project ↗
        </a>
      </div>
    </section>
  );
}