"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import RevealWrapper from "@/components/ui/RevealWrapper";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaPlay, FaPause, FaVolumeHigh, FaVolumeXmark } from "react-icons/fa6";

// Split @mux/mux-video-react + hls.js out of the initial page bundle
const MuxVideo = dynamic(() => import("@mux/mux-video-react"), { ssr: false });

type LongFormCategory = "Commercial" | "Podcast";

interface LongFormProject {
  id: string;
  category: LongFormCategory;
  categoryLabel: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string;
  duration: string;
  videoSrc: string;
  fallbackSrc: string;
  poster: string;
  muxPlaybackId?: string;
}

const PROJECTS: LongFormProject[] = [
  {
    id: "commercial-1",
    category: "Commercial",
    categoryLabel: "Commercial & Brand Film",
    tag: "COMMERCIAL & BRAND FILM",
    title: "Cinematic Brand Commercial",
    description:
      "A high-impact commercial engineered to elevate local business credibility, showcase premium products, and convert interest into paying clients.",
    deliverables: "Commercial Master • Social Cutdowns • Audio Mastering",
    duration: "01:45 Master",
    videoSrc:
      "https://res.cloudinary.com/akjttfwt/video/upload/AQMjMClgiGnboMqYtzD5Mg5Y7YTEibymko8uC8Fna0KH1zssJw1bi5UjK8wIP5hqVFCvTQzNRWD7y_rC2061iBd6fl-t-1eIqIILFSM_rxnjpg.mp4",
    fallbackSrc:
      "https://res.cloudinary.com/akjttfwt/video/upload/AQMjMClgiGnboMqYtzD5Mg5Y7YTEibymko8uC8Fna0KH1zssJw1bi5UjK8wIP5hqVFCvTQzNRWD7y_rC2061iBd6fl-t-1eIqIILFSM_rxnjpg.mp4",
    poster:
      "https://res.cloudinary.com/akjttfwt/video/upload/so_1,w_1200,q_auto,f_auto/AQMjMClgiGnboMqYtzD5Mg5Y7YTEibymko8uC8Fna0KH1zssJw1bi5UjK8wIP5hqVFCvTQzNRWD7y_rC2061iBd6fl-t-1eIqIILFSM_rxnjpg.jpg",
  },
  {
    id: "commercial-2",
    category: "Commercial",
    categoryLabel: "Commercial & Brand Film",
    tag: "COMMERCIAL & BRAND FILM",
    title: "High-Impact Commercial Campaign",
    description:
      "Dynamic commercial storytelling capturing brand identity, emotional engagement, and customer action with television-grade cinematography.",
    deliverables: "Full 4K Master • Color Grade • Sound Mix",
    duration: "01:30 Master",
    videoSrc:
      "https://stream.mux.com/X2dlDyQJQBzQketuqa1uokTU1tFN8B8W005b01kTNgjdk.m3u8",
    fallbackSrc:
      "https://stream.mux.com/X2dlDyQJQBzQketuqa1uokTU1tFN8B8W005b01kTNgjdk.m3u8",
    poster:
      "https://image.mux.com/X2dlDyQJQBzQketuqa1uokTU1tFN8B8W005b01kTNgjdk/thumbnail.jpg?time=2",
    muxPlaybackId: "X2dlDyQJQBzQketuqa1uokTU1tFN8B8W005b01kTNgjdk",
  },
  {
    id: "commercial-3",
    category: "Commercial",
    categoryLabel: "Commercial & Brand Film",
    tag: "PRODUCT SHOWCASE & COMMERCIAL",
    title: "Precision Product Commercial",
    description:
      "Macro product cinematography combined with rhythmic sound design and razor-sharp post-production engineered for maximum customer retention.",
    deliverables: "Commercial Master • Social Cutdowns • Audio Mastering",
    duration: "01:15 Master",
    videoSrc:
      "https://stream.mux.com/MdBUnGJ02WGa7CVatC6RDqc6CY7vvBzPaEmQfsmgjEHo.m3u8",
    fallbackSrc:
      "https://stream.mux.com/MdBUnGJ02WGa7CVatC6RDqc6CY7vvBzPaEmQfsmgjEHo.m3u8",
    poster:
      "https://image.mux.com/MdBUnGJ02WGa7CVatC6RDqc6CY7vvBzPaEmQfsmgjEHo/thumbnail.jpg?time=2",
    muxPlaybackId: "MdBUnGJ02WGa7CVatC6RDqc6CY7vvBzPaEmQfsmgjEHo",
  },
  {
    id: "podcast-3",
    category: "Podcast",
    categoryLabel: "Podcast",
    tag: "EPISODIC & INTERVIEW",
    title: "Executive Dialogue & Studio Master",
    description:
      "Full-length studio conversation with cinematic multi-angle framing, crystal clear audio mastering, and engaging visual pacing tailored for modern audiences.",
    deliverables: "Multi-Angle Master • Dynamic Sound Mix • Color Grading",
    duration: "45:10 Episode",
    videoSrc:
      "https://stream.mux.com/n802lAeSZ1fbAHpa7aE01OmN5P5BqbNvclWKNL025LgZOY.m3u8",
    fallbackSrc:
      "https://stream.mux.com/n802lAeSZ1fbAHpa7aE01OmN5P5BqbNvclWKNL025LgZOY.m3u8",
    poster:
      "https://image.mux.com/n802lAeSZ1fbAHpa7aE01OmN5P5BqbNvclWKNL025LgZOY/thumbnail.jpg?time=2",
    muxPlaybackId: "n802lAeSZ1fbAHpa7aE01OmN5P5BqbNvclWKNL025LgZOY",
  },
  {
    id: "podcast-4",
    category: "Podcast",
    categoryLabel: "Podcast",
    tag: "STUDIO BROADCAST",
    title: "Insight Dialogue: Special Edition",
    description:
      "Television-grade multicam production with seamless switching, professional color treatment, and crisp dialogue delivery.",
    deliverables: "Multi-Angle 4K Master • Vocal Mastering • Color Grading",
    duration: "42:15 Episode",
    videoSrc:
      "https://stream.mux.com/ot5QwzVhzFjO000248jElUyvqfLPxp4ScJ5RUXMj9eg8Q.m3u8",
    fallbackSrc:
      "https://stream.mux.com/ot5QwzVhzFjO000248jElUyvqfLPxp4ScJ5RUXMj9eg8Q.m3u8",
    poster:
      "https://image.mux.com/ot5QwzVhzFjO000248jElUyvqfLPxp4ScJ5RUXMj9eg8Q/thumbnail.jpg?time=2",
    muxPlaybackId: "ot5QwzVhzFjO000248jElUyvqfLPxp4ScJ5RUXMj9eg8Q",
  },
  {
    id: "podcast-5",
    category: "Podcast",
    categoryLabel: "Podcast",
    tag: "EPISODIC & CONVERSATION",
    title: "The Creative Engine Session",
    description:
      "Long-form conversational interview cut with narrative depth, smooth multi-angle pacing, and broadcast audio mastering.",
    deliverables: "4K Master Cut • Multitrack Sound Mix • Chapter Polish",
    duration: "38:40 Episode",
    videoSrc:
      "https://stream.mux.com/oyfC401AYpQ1HbP96Kei02odzS00mIAe2DuZ006UywRvfAM.m3u8",
    fallbackSrc:
      "https://stream.mux.com/oyfC401AYpQ1HbP96Kei02odzS00mIAe2DuZ006UywRvfAM.m3u8",
    poster:
      "https://image.mux.com/oyfC401AYpQ1HbP96Kei02odzS00mIAe2DuZ006UywRvfAM/thumbnail.jpg?time=2",
    muxPlaybackId: "oyfC401AYpQ1HbP96Kei02odzS00mIAe2DuZ006UywRvfAM",
  },
];

const CATEGORIES: readonly LongFormCategory[] = ["Commercial", "Podcast"];

const CATEGORY_META: Record<
  LongFormCategory,
  { index: string; label: string; description: string; count: number }
> = {
  Commercial: {
    index: "01",
    label: "Commercial",
    description:
      "Brand commercials, product showcases, and high-converting launch films graded to broadcast cinema standards.",
    count: PROJECTS.filter((p) => p.category === "Commercial").length,
  },
  Podcast: {
    index: "02",
    label: "Podcast",
    description:
      "Multi-angle studio conversations, executive dialogues, and broadcast-mastered episodic productions.",
    count: PROJECTS.filter((p) => p.category === "Podcast").length,
  },
};

function parseDuration(str: string): number {
  const match = str.match(/(\d+):(\d+)/);
  if (match) {
    const mins = parseInt(match[1], 10);
    const secs = parseInt(match[2], 10);
    return mins * 60 + secs;
  }
  return 0;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || !Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

interface LongFormCardProps {
  project: LongFormProject;
  isActiveProject: boolean;
  isUnmuted: boolean;
  onActivateProject: (id: string | null) => void;
  onToggleMute: (id: string) => void;
}

function LongFormCard({
  project,
  isActiveProject,
  isUnmuted,
  onActivateProject,
  onToggleMute,
}: LongFormCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldLoadMedia, setShouldLoadMedia] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  // Defer HLS/Mux player mount until card approaches viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el || shouldLoadMedia) return;

    const proximityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoadMedia(true);
          proximityObserver.disconnect();
        }
      },
      { rootMargin: "350px 350px" }
    );

    proximityObserver.observe(el);
    return () => proximityObserver.disconnect();
  }, [shouldLoadMedia]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isUnmuted;
      videoRef.current.defaultMuted = !isUnmuted;
    }
  }, [isUnmuted, project.videoSrc]);

  useEffect(() => {
    if (!isActiveProject && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isActiveProject]);

  // Pause active video cleanly if scrolled completely off-screen
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.intersectionRatio < 0.1) {
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
          if (isActiveProject) {
            onActivateProject(null);
          }
        }
      },
      { threshold: [0.05] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isActiveProject, onActivateProject]);

  const effectiveDuration =
    duration > 0 && Number.isFinite(duration)
      ? duration
      : parseDuration(project.duration);

  const progress =
    effectiveDuration > 0
      ? Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100))
      : 0;

  const handleTimeUpdate = () => {
    if (!isScrubbing && videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (
      videoRef.current &&
      Number.isFinite(videoRef.current.duration) &&
      videoRef.current.duration > 0
    ) {
      setDuration(videoRef.current.duration);
    }
  };

  const seekTo = (clientX: number) => {
    if (!timelineRef.current || !videoRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = rect.width > 0 ? clickX / rect.width : 0;
    const targetDur =
      duration > 0 && Number.isFinite(duration)
        ? duration
        : parseDuration(project.duration);
    if (targetDur > 0) {
      const newTime = percentage * targetDur;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleTimelinePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsScrubbing(true);
    seekTo(e.clientX);

    const onPointerMove = (moveEvent: PointerEvent) => {
      seekTo(moveEvent.clientX);
    };

    const onPointerEnd = () => {
      setIsScrubbing(false);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
  };

  const handleMouseEnter = () => {
    const isTouch =
      typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || !videoRef.current) return;

    const p = videoRef.current.play();
    if (p !== undefined) {
      p.catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current && !isScrubbing && !isActiveProject) {
      videoRef.current.pause();
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      onActivateProject(project.id);
      const p = videoRef.current.play();
      if (p !== undefined) {
        p.catch(() => {});
      }
    } else if (!isActiveProject) {
      onActivateProject(project.id);
    } else {
      videoRef.current.pause();
      onActivateProject(null);
    }
  };

  const handleMuteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;

    if (!isUnmuted) {
      onActivateProject(project.id);
      if (videoRef.current.paused) {
        const p = videoRef.current.play();
        if (p !== undefined) {
          p.catch(() => {});
        }
      }
    }
    onToggleMute(project.id);
  };

  const mediaProps = {
    ref: videoRef,
    muted: !isUnmuted,
    loop: true,
    playsInline: true,
    poster: project.poster,
    preload: "metadata" as const,
    onPlay: () => setIsPlaying(true),
    onPause: () => setIsPlaying(false),
    onTimeUpdate: handleTimeUpdate,
    onLoadedMetadata: handleLoadedMetadata,
    onDurationChange: handleLoadedMetadata,
    onEnded: () => setIsPlaying(false),
    className:
      "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]",
  };

  return (
    <article
      ref={cardRef}
      className="flex w-[min(85vw,340px)] sm:w-[460px] md:w-[560px] lg:w-[620px] shrink-0 snap-start flex-col gap-4"
    >
      {/* 16:9 Cinema Frame */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`group relative aspect-video w-full overflow-hidden rounded-[1.4rem] sm:rounded-[1.8rem] border-[3px] sm:border-[3.5px] bg-ink p-0.5 transition-all duration-500 ease-out select-none ${
          isActiveProject
            ? "border-accent shadow-[0_25px_65px_rgba(0,0,0,0.95),0_0_35px_rgba(214,17,108,0.38)] scale-[1.01]"
            : "border-white/85 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_20px_rgba(255,255,255,0.08)] hover:scale-[1.02] hover:border-white hover:shadow-[0_25px_65px_rgba(0,0,0,0.95),0_0_35px_rgba(214,17,108,0.3)]"
        }`}
      >
        {/* Inner Video Clipping Area */}
        <div className="relative h-full w-full overflow-hidden rounded-[1.2rem] sm:rounded-[1.55rem] bg-black">
          {!shouldLoadMedia ? (
            /* Lightweight poster placeholder until card nears viewport */
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.poster}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          ) : project.muxPlaybackId ? (
            <MuxVideo playbackId={project.muxPlaybackId} {...mediaProps} />
          ) : (
            <video
              src={project.videoSrc}
              {...mediaProps}
              onError={() => {
                if (
                  videoRef.current &&
                  project.fallbackSrc &&
                  videoRef.current.src !== project.fallbackSrc
                ) {
                  videoRef.current.src = project.fallbackSrc;
                }
              }}
            />
          )}

          {/* Accessible Play/Pause Hit Area */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`${isPlaying ? "Pause" : "Play"} ${project.title}`}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          />

          {/* Ambient Dark Gradient for Contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/45 transition-opacity duration-300 group-hover:opacity-70" />

          {/* Top Badges */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 sm:top-4 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-2">
            <span className="eyebrow rounded-full border border-white/20 bg-black/75 px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[9px] sm:text-[11px] text-paper truncate">
              {project.categoryLabel.toUpperCase()}
            </span>
            <span className="eyebrow shrink-0 rounded-full border border-white/20 bg-black/75 px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[9px] sm:text-[11px] text-paper">
              {project.duration}
            </span>
          </div>

          {/* Minimal Centered Play Button (Fades out when playing) */}
          {!isPlaying && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/30 transition-all duration-300">
              <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/40 bg-black/75 text-white shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-black/90 group-hover:text-accent">
                <FaPlay className="ml-0.5 sm:ml-1 text-base sm:text-xl" />
              </div>
            </div>
          )}

          {/* Bottom Control Bar with Touch-Friendly Interactive Timeline */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end px-3 sm:px-4 pb-2.5 sm:pb-3.5 pt-6 bg-gradient-to-t from-black/95 via-black/65 to-transparent"
          >
            {/* Interactive Timeline Bar (Pointer Events + Touch-None for mobile scrubbing) */}
            <div
              ref={timelineRef}
              onPointerDown={handleTimelinePointerDown}
              role="slider"
              aria-label={`Seek ${project.title}`}
              aria-valuemin={0}
              aria-valuemax={Math.round(effectiveDuration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              className="group/timeline relative h-8 w-full flex items-center cursor-pointer select-none touch-none py-2"
            >
              {/* Background Track */}
              <div className="relative h-1.5 w-full rounded-full bg-white/25 overflow-hidden transition-all duration-200 group-hover/timeline:h-2">
                <div
                  className="h-full bg-gradient-to-r from-accent via-[#ff2d7a] to-accent rounded-full transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Scrubber Thumb (Always accessible on touch, hover-reveal on desktop) */}
              <div
                className="absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_10px_rgba(214,17,108,0.9)] border-2 border-accent transition-transform duration-150 pointer-events-none scale-100 sm:scale-0 sm:group-hover/timeline:scale-100"
                style={{
                  left: `calc(${progress}% - 7px)`,
                }}
              />
            </div>

            {/* Controls & Time Metadata Row */}
            <div className="flex items-center justify-between text-xs text-white">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-accent text-white transition-all cursor-pointer hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <FaPause className="text-[10px]" />
                  ) : (
                    <FaPlay className="text-[10px] ml-0.5" />
                  )}
                </button>

                <div className="flex items-center gap-1 font-mono text-[11px] text-paper-dim font-medium tracking-tight">
                  <span className="text-white font-semibold">{formatTime(currentTime)}</span>
                  <span className="text-white/40">/</span>
                  <span>{formatTime(effectiveDuration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider text-white/70 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                  {isPlaying ? "Playing" : "Preview"}
                </span>

                <button
                  type="button"
                  onClick={handleMuteClick}
                  aria-label={isUnmuted ? "Mute audio" : "Unmute audio"}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                    isUnmuted
                      ? "border-accent bg-accent/25 text-white"
                      : "border-white/20 bg-black/75 text-white hover:bg-black/90 hover:border-white/50"
                  }`}
                >
                  {isUnmuted ? (
                    <FaVolumeHigh className="text-[11px] text-accent animate-pulse" />
                  ) : (
                    <FaVolumeXmark className="text-[11px] text-white" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Metadata Below Frame */}
      <div className="space-y-1.5 px-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent truncate">
            {project.tag}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-paper-dim/70 shrink-0">
            {project.deliverables.split("•")[0].trim()}
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-xl font-medium leading-snug text-paper line-clamp-1">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm leading-relaxed text-paper-dim/85 font-light line-clamp-2">
          {project.description}
        </p>
      </div>
    </article>
  );
}

export default function LongForm() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<LongFormCategory>("Commercial");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [unmutedProjectId, setUnmutedProjectId] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const railRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const filteredProjects = PROJECTS.filter((p) => p.category === activeCategory);
  const activeMeta = CATEGORY_META[activeCategory];

  const updateScrollBounds = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  const setRailRef = useCallback(
    (node: HTMLDivElement | null) => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      railRef.current = node;

      if (node) {
        const observer = new ResizeObserver(() => {
          updateScrollBounds();
        });
        observer.observe(node);
        observerRef.current = observer;
      }
    },
    [updateScrollBounds]
  );

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const handleCategoryChange = (nextCategory: LongFormCategory) => {
    if (nextCategory === activeCategory) return;
    setActiveCategory(nextCategory);
    setActiveProjectId(null);
    setUnmutedProjectId(null);
    setCanScrollLeft(false);
    setCanScrollRight(false);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIdx =
        e.key === "ArrowRight"
          ? (idx + 1) % CATEGORIES.length
          : (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
      handleCategoryChange(CATEGORIES[nextIdx]);
    } else if (e.key === "Home") {
      e.preventDefault();
      handleCategoryChange(CATEGORIES[0]);
    } else if (e.key === "End") {
      e.preventDefault();
      handleCategoryChange(CATEGORIES[CATEGORIES.length - 1]);
    }
  };

  const handleActivateProject = useCallback((id: string | null) => {
    setActiveProjectId(id);
    if (id === null) {
      setUnmutedProjectId(null);
    }
  }, []);

  const handleToggleMute = (id: string) => {
    setUnmutedProjectId((prev) => (prev === id ? null : id));
  };

  const scrollRail = (direction: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(600, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const hasOverflow = canScrollLeft || canScrollRight;

  return (
    <section
      id="work"
      className="relative w-full scroll-mt-24 border-b border-line py-24 md:py-32 bg-ink overflow-hidden"
    >
      {/* Header Row: 12-Column Grid */}
      <RevealWrapper className="portfolio-grid-container mb-12">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-accent font-mono">LONG FORM &amp; COMMERCIALS</span>
              <span className="h-px w-8 bg-accent/40" />
            </div>
            <h2 className="headline-display text-paper">
              Videos that tell your{" "}
              <span className="italic font-light text-paper">business story.</span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:text-right space-y-4">
            <p className="max-w-md lg:ml-auto text-sm sm:text-base text-paper-dim leading-relaxed">
              Commercials, podcasts, and customer showcases that clearly explain what you do, answer buyer questions, and build lasting trust.
            </p>
          </div>
        </div>

        {/* 2-Category Tab Bar (Commercial first, Podcast second) & Navigation Bar */}
        <div className="flex flex-col gap-5 pt-10 border-t border-line mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Long-form work categories"
              className="flex flex-wrap items-center gap-2.5"
            >
              {CATEGORIES.map((cat, idx) => {
                const meta = CATEGORY_META[cat];
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    id={`longform-tab-${cat.toLowerCase()}`}
                    aria-selected={isSelected}
                    aria-controls={`longform-panel-${cat.toLowerCase()}`}
                    onClick={() => handleCategoryChange(cat)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative eyebrow px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isSelected
                        ? "border-accent text-paper"
                        : "border-line bg-paper/[0.02] text-paper-dim hover:border-paper/40 hover:text-paper"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "longform-tab-pill"}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-accent/20 shadow-[0_0_20px_rgba(214,17,108,0.28)] -z-10"
                      />
                    )}
                    <span className="font-mono text-[10px] text-accent">{meta.index}</span>
                    <span>{meta.label}</span>
                    <span className="font-mono text-[10px] text-paper-dim/80">
                      ({String(meta.count).padStart(2, "0")})
                    </span>
                  </button>
                );
              })}
            </div>

            {hasOverflow && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail("left")}
                  disabled={!canScrollLeft}
                  aria-label={`Scroll ${activeCategory} videos left`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper/[0.02] text-paper-dim transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail("right")}
                  disabled={!canScrollRight}
                  aria-label={`Scroll ${activeCategory} videos right`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper/[0.02] text-paper-dim transition-colors hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  →
                </button>
              </div>
            )}
          </div>

          <p className="text-xs sm:text-sm text-paper-dim/85 font-light max-w-2xl">
            {activeMeta.description}
          </p>
        </div>
      </RevealWrapper>

      {/* Horizontal-Scroll Slider Rail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          role="tabpanel"
          id={`longform-panel-${activeCategory.toLowerCase()}`}
          aria-labelledby={`longform-tab-${activeCategory.toLowerCase()}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
        >
          <div
            ref={setRailRef}
            onScroll={updateScrollBounds}
            className="flex gap-6 lg:gap-8 overflow-x-auto px-[clamp(1.5rem,5vw,6rem)] pb-8 pt-2 scroll-smooth [scroll-snap-type:x_mandatory] [scrollbar-width:thin] [scrollbar-color:rgba(237,234,227,0.2)_transparent]"
          >
            {filteredProjects.map((project) => (
              <LongFormCard
                key={project.id}
                project={project}
                isActiveProject={activeProjectId === project.id}
                isUnmuted={unmutedProjectId === project.id}
                onActivateProject={handleActivateProject}
                onToggleMute={handleToggleMute}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
