"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import RevealWrapper from "@/components/ui/RevealWrapper";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaVolumeHigh, FaVolumeXmark, FaPlay, FaPause } from "react-icons/fa6";

type ReelCategory = "Clients" | "AI";

interface ReelItem {
  id: string;
  category: ReelCategory;
  code: string;
  title: string;
  hook: string;
  duration: string;
  videoSrc: string;
  poster: string;
  startOffset?: number;
}

const REELS: ReelItem[] = [
  {
    id: "clients-2",
    category: "Clients",
    code: "01",
    title: "3D Map Motion & Narrative Animation",
    hook: "Bespoke 3D terrain motion graphics and animated route tracking transforming complex data into a visual story.",
    duration: "0:30",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/MAP_animation_changess_wyhumm.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/MAP_animation_changess_wyhumm.jpg",
    startOffset: 1,
  },
  {
    id: "clients-lassi",
    category: "Clients",
    code: "02",
    title: "Lassi & Kulfi — Local F&B Promo",
    hook: "High-contrast product cutouts, energetic Marathi hooks, and appetizing food visuals built to drive footfall.",
    duration: "1:14",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/v1796714091/rs_media_lassi_1_svxw7o.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/v1796714091/rs_media_lassi_1_svxw7o.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-studio-finance",
    category: "Clients",
    code: "03",
    title: "Studio Authority & Kinetic Finance Reel",
    hook: "Studio-lit talking-head authority blended with bold financial motion graphics and retention-driven pacing.",
    duration: "1:10",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/v1796715871/1119_1_mrond7.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/v1796715871/1119_1_mrond7.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-supriya",
    category: "Clients",
    code: "04",
    title: "SB Wealthcare — Financial Advisory Reel",
    hook: "Direct-to-camera authority edit with growth-graph backdrop and punchy regional captions built for lead trust.",
    duration: "0:49",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/supriya_reel_z2scnv.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/supriya_reel_z2scnv.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-kairi-1",
    category: "Clients",
    code: "05",
    title: "Kairi Home Stay — Nature Retreat Reveal",
    hook: "Atmospheric forest walk-up and sunlit laterite cottage framing graded to evoke instant getaway desire.",
    duration: "0:21",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/kairi_farm_stay_g9yu3w.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/kairi_farm_stay_g9yu3w.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-crust",
    category: "Clients",
    code: "06",
    title: "Crust & Co. — Cafe & Lounge Showcase",
    hook: "Seamless doorway reveal and rhythmic lifestyle pacing crafted to spotlight brand ambiance and hospitality.",
    duration: "0:59",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/v1796713080/crust_reel_zz1tir.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/v1796713080/crust_reel_zz1tir.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-bnb",
    category: "Clients",
    code: "07",
    title: "Brick & Beam Realty — Thane Property Reel",
    hook: "Aerial twilight drone opener paired with bold location titles and crisp Marathi-English property hooks.",
    duration: "0:41",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/v1796713081/BNB_od0trr.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/v1796713081/BNB_od0trr.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-ginas",
    category: "Clients",
    code: "08",
    title: "Gina's Cakes — Festive Hamper Campaign",
    hook: "Warm founder-led product showcase with crisp bakery color grading and regional captions driving local orders.",
    duration: "0:59",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/v1796713083/ginas_cake_reel_yuwhus.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/v1796713083/ginas_cake_reel_yuwhus.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-kairi-2",
    category: "Clients",
    code: "09",
    title: "Kairi Home Stay — Konkan Therapy Tour",
    hook: "Bespoke bilingual title design and warm interior pacing highlighting authentic Konkan heritage stays.",
    duration: "0:37",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/v1796713085/kairi_farm_stay1_a5tp8t.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/v1796713085/kairi_farm_stay1_a5tp8t.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-1",
    category: "Clients",
    code: "10",
    title: "Iman Gadzhi Style Documentary Trailer",
    hook: "Retention-first pacing, bespoke film textures, and cinematic kinetic graphics driving elite conversions.",
    duration: "0:38",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/iman_gadhzi_trail_021_tjl8ab.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1,w_800,q_auto,f_auto/iman_gadhzi_trail_021_tjl8ab.jpg",
  },
  {
    id: "clients-3",
    category: "Clients",
    code: "11",
    title: "On-Set Production & BTS Reel",
    hook: "Dynamic insider perspective contrasting live production sets with polished commercial post-finishing.",
    duration: "0:42",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/BTS_3_q2dz0y.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_2,w_800,q_auto,f_auto/BTS_3_q2dz0y.jpg",
    startOffset: 1.5,
  },
  {
    id: "clients-4",
    category: "Clients",
    code: "12",
    title: "Signature Brand Commercial Intro",
    hook: "Impactful identity reveal engineered with punchy glitch sound design and high-contrast typography.",
    duration: "0:20",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/DO_NEW_INTT_dsvfqo.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/DO_NEW_INTT_dsvfqo.jpg",
  },
  {
    id: "clients-5",
    category: "Clients",
    code: "13",
    title: "Festive Campaign & Cultural Storytelling",
    hook: "Emotion-driven brand film blending cultural nostalgia, warm palette grading, and e-commerce conversion hooks.",
    duration: "0:48",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/RAKHI_mtezam.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/RAKHI_mtezam.jpg",
  },
  {
    id: "clients-6",
    category: "Clients",
    code: "14",
    title: "Sid RW High-Velocity Authority Reel",
    hook: "High-octane jump cuts, speed-ramped transitions, and kinetic sound design engineered for viral reach.",
    duration: "0:34",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/SID_RW_REEL_syvxtj.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/SID_RW_REEL_syvxtj.jpg",
  },
  {
    id: "clients-7",
    category: "Clients",
    code: "15",
    title: "Varceli Luxury Fashion & Apparel",
    hook: "Sophisticated editorial grading, seamless product transitions, and modern luxury brand aesthetics.",
    duration: "0:30",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/VARCELI_changess...2_whg2w9.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/VARCELI_changess...2_whg2w9.jpg",
    startOffset: 1,
  },
  {
    id: "clients-8",
    category: "Clients",
    code: "16",
    title: "CMAI National Trade Fair Campaign",
    hook: "Large-scale industry event recap featuring dynamic lower-thirds, broadcast motion graphics, and strong CTAs.",
    duration: "0:35",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/CMAI_New_End_Slide_kyzy7j.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/CMAI_New_End_Slide_kyzy7j.jpg",
  },
  {
    id: "ai-1",
    category: "AI",
    code: "01",
    title: "Generative AI Visual Synthesis",
    hook: "Next-gen AI visual worldbuilding styled for premium commercial ads.",
    duration: "0:25",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/Ai_video_acbo1t.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/Ai_video_acbo1t.jpg",
  },
  {
    id: "ai-2",
    category: "AI",
    code: "02",
    title: "Neural Motion & Surreal Cut",
    hook: "Seamless AI morphing sequences engineered for maximum viewer retention.",
    duration: "0:30",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/ai_video1_vzml7m.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_1.5,w_800,q_auto,f_auto/ai_video1_vzml7m.jpg",
    startOffset: 1.5,
  },
  {
    id: "ai-3",
    category: "AI",
    code: "03",
    title: "Synthetic Product Storytelling",
    hook: "Hyper-realistic AI visual effects and lighting for modern brand marketing.",
    duration: "0:28",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/Ai_video2_df34k4.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/Ai_video2_df34k4.jpg",
  },
  {
    id: "ai-4",
    category: "AI",
    code: "04",
    title: "Futuristic Cinematic Render",
    hook: "Midjourney to Runway sequence graded to commercial film standards.",
    duration: "0:32",
    videoSrc: "https://res.cloudinary.com/akjttfwt/video/upload/Ai_video3_fakoai.mp4",
    poster: "https://res.cloudinary.com/akjttfwt/video/upload/so_0,w_800,q_auto,f_auto/Ai_video3_fakoai.jpg",
  },
];

const CATEGORIES: readonly ReelCategory[] = ["Clients", "AI"];

const CATEGORY_META: Record<
  ReelCategory,
  { index: string; label: string; description: string; count: number }
> = {
  Clients: {
    index: "01",
    label: "Clients",
    description:
      "Commercial reels, luxury fashion, 3D map animation, and high-retention creator edits crafted for real brands.",
    count: REELS.filter((r) => r.category === "Clients").length,
  },
  AI: {
    index: "02",
    label: "AI",
    description:
      "Commercial-grade generative worldbuilding, surreal visual synthesis, and Runway-to-film color pipelines.",
    count: REELS.filter((r) => r.category === "AI").length,
  },
};

function parseDuration(str: string): number {
  const match = str.match(/(\d+):(\d+)/);
  if (!match) return 0;
  return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

interface ReelTileProps {
  item: ReelItem;
  isActiveReel: boolean;
  isTouchPreview: boolean;
  isUnmuted: boolean;
  onActivateReel: (id: string | null) => void;
  onTouchPreview: (id: string | null) => void;
  onToggleMute: (id: string) => void;
}

function ReelTile({
  item,
  isActiveReel,
  isTouchPreview,
  isUnmuted,
  onActivateReel,
  onTouchPreview,
  onToggleMute,
}: ReelTileProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Defer video metadata/range fetches until card approaches viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el || shouldPreload) return;

    const proximityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldPreload(true);
          proximityObserver.disconnect();
        }
      },
      { rootMargin: "200px 320px" }
    );

    proximityObserver.observe(el);
    return () => proximityObserver.disconnect();
  }, [shouldPreload]);

  const effectiveDuration =
    duration > 0 && Number.isFinite(duration) ? duration : parseDuration(item.duration);
  const progress =
    effectiveDuration > 0
      ? Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100))
      : 0;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !isUnmuted;
    }
  }, [isUnmuted]);

  useEffect(() => {
    if (!isActiveReel && !isTouchPreview && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isActiveReel, isTouchPreview]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const isTouch =
      typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
    if (!isTouch) return;

    if (isTouchPreview && !isActiveReel) {
      if (item.startOffset && video.currentTime < item.startOffset) {
        video.currentTime = item.startOffset;
      }
      video.play().catch(() => {});
    }
  }, [isTouchPreview, isActiveReel, item.startOffset]);

  // Coordinate single-card touch preview and pause active/unmuted reels when scrolled off-screen
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const isTouch =
      typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const ratio = entry.intersectionRatio;

        if (ratio < 0.1) {
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
          if (isActiveReel) {
            onActivateReel(null);
          }
          if (isTouchPreview) {
            onTouchPreview(null);
          }
        } else if (isTouch && ratio >= 0.75) {
          onTouchPreview(item.id);
        } else if (isTouch && ratio < 0.5 && isTouchPreview) {
          onTouchPreview(null);
        }
      },
      { threshold: [0.05, 0.5, 0.75] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.id, isActiveReel, isTouchPreview, onActivateReel, onTouchPreview]);

  const seekToStartOffsetIfNeeded = () => {
    if (videoRef.current && item.startOffset && videoRef.current.currentTime < item.startOffset) {
      videoRef.current.currentTime = item.startOffset;
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    if (item.startOffset && videoRef.current.currentTime < item.startOffset) {
      videoRef.current.currentTime = item.startOffset;
    }
    if (Number.isFinite(videoRef.current.duration) && videoRef.current.duration > 0) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleMouseEnter = () => {
    const isTouch =
      typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || !videoRef.current) return;

    seekToStartOffsetIfNeeded();
    videoRef.current.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (!videoRef.current || isActiveReel) return;

    videoRef.current.pause();
    const resetTime = item.startOffset || 0;
    videoRef.current.currentTime = resetTime;
    setCurrentTime(resetTime);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      seekToStartOffsetIfNeeded();
      onActivateReel(item.id);
      videoRef.current.play().catch(() => {});
    } else if (!isActiveReel) {
      onActivateReel(item.id);
    } else {
      videoRef.current.pause();
      onActivateReel(null);
    }
  };

  const handleMuteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;

    if (!isUnmuted) {
      seekToStartOffsetIfNeeded();
      onActivateReel(item.id);
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
    onToggleMute(item.id);
  };

  const isHighlighted = isActiveReel || isPlaying;

  return (
    <article className="flex w-[248px] sm:w-[270px] md:w-[290px] shrink-0 snap-start flex-col gap-4">
      {/* 9:16 Vertical Phone Frame */}
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`group relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] sm:rounded-[2.2rem] border-[3.5px] bg-ink p-0.5 transition-all duration-500 ease-out select-none ${
          isActiveReel
            ? "border-accent shadow-[0_25px_65px_rgba(0,0,0,0.95),0_0_38px_rgba(214,17,108,0.4)] scale-[1.01]"
            : "border-white/85 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_20px_rgba(255,255,255,0.08)] hover:scale-[1.02] hover:border-white hover:shadow-[0_25px_65px_rgba(0,0,0,0.95),0_0_35px_rgba(214,17,108,0.3)]"
        }`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] sm:rounded-[1.9rem] bg-black">
          <video
            ref={videoRef}
            muted={!isUnmuted}
            loop
            playsInline
            poster={item.poster}
            preload={shouldPreload ? "metadata" : "none"}
            onLoadedMetadata={handleLoadedMetadata}
            onDurationChange={handleLoadedMetadata}
            onTimeUpdate={() => {
              if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
            }}
            onWaiting={() => setIsBuffering(true)}
            onCanPlay={() => setIsBuffering(false)}
            onPlaying={() => {
              setIsBuffering(false);
              setIsPlaying(true);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => {
              setIsBuffering(false);
              setIsPlaying(false);
            }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          >
            <source src={item.videoSrc} type="video/mp4" />
          </video>

          {/* Accessible Play/Pause Hit Area */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`${isPlaying ? "Pause" : "Play"} ${item.title}`}
            className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          />

          {/* Subtle top & bottom gradient scrims for HUD legibility */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 via-black/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Top HUD: Index Tag + Duration */}
          <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper">
              <span className="text-accent font-semibold">{item.code}</span>
              <span className="text-white/40">•</span>
              <span>{item.category}</span>
            </span>

            <span className="rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[10px] tracking-wider text-paper">
              {item.duration}
            </span>
          </div>

          {/* Center Play / Buffering Indicator */}
          {(!isPlaying || isBuffering) && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/30 transition-all duration-300">
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/40 bg-black/75 text-white shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-black/90 group-hover:text-accent">
                {isBuffering ? (
                  <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-accent animate-spin" />
                ) : (
                  <FaPlay className="ml-1 text-lg sm:text-xl" />
                )}
              </div>
            </div>
          )}

          {/* Bottom Control Bar: Live Progress + Play/Mute */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-2.5 px-3.5 pb-3.5 pt-4"
          >
            {/* Playback Progress Hairline */}
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent via-pink-400 to-accent transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  aria-label={isPlaying ? "Pause reel" : "Play reel"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent/80 cursor-pointer"
                >
                  {isPlaying ? (
                    <FaPause className="text-[10px]" />
                  ) : (
                    <FaPlay className="ml-0.5 text-[10px]" />
                  )}
                </button>

                <span className="font-mono text-[10px] tracking-wider text-white/80">
                  {isHighlighted ? `${formatTime(currentTime)} / ${item.duration}` : item.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={handleMuteClick}
                aria-label={isUnmuted ? "Mute reel" : "Unmute reel"}
                className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                  isUnmuted
                    ? "border-accent bg-accent/25 text-white"
                    : "border-white/30 bg-black/75 text-white hover:bg-black/90 hover:border-white/60"
                }`}
              >
                {isUnmuted ? (
                  <FaVolumeHigh className="text-xs text-accent animate-pulse" />
                ) : (
                  <FaVolumeXmark className="text-xs text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Caption Block Below Frame */}
      <div className="space-y-1.5 px-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            {item.category} • {item.code}
          </span>
          <span className="font-mono text-[10px] tracking-wider text-paper-dim/60">
            {item.duration}
          </span>
        </div>

        <h3 className="font-display text-base sm:text-lg font-medium leading-snug text-paper line-clamp-1">
          {item.title}
        </h3>

        <p className="text-xs leading-relaxed text-paper-dim/85 font-light line-clamp-2">
          {item.hook}
        </p>
      </div>
    </article>
  );
}

export default function ShortForm() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ReelCategory>("Clients");
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [touchPreviewId, setTouchPreviewId] = useState<string | null>(null);
  const [unmutedReelId, setUnmutedReelId] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const railRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const filteredReels = REELS.filter((r) => r.category === activeCategory);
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

  const handleCategoryChange = (nextCategory: ReelCategory) => {
    if (nextCategory === activeCategory) return;
    setActiveCategory(nextCategory);
    setActiveReelId(null);
    setTouchPreviewId(null);
    setUnmutedReelId(null);
    setCanScrollLeft(false);
    setCanScrollRight(false);
  };

  const handleActivateReel = useCallback((id: string | null) => {
    setActiveReelId(id);
    if (id === null) {
      setUnmutedReelId(null);
    }
  }, []);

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

  const scrollRail = (direction: "left" | "right") => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(340, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleToggleMute = (id: string) => {
    setUnmutedReelId((prev) => (prev === id ? null : id));
  };

  const hasOverflow = canScrollLeft || canScrollRight;

  return (
    <section
      id="reels"
      className="relative w-full scroll-mt-24 border-b border-line pt-12 pb-24 md:pt-16 md:pb-28 bg-ink overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-accent/5 blur-[130px]" />

      {/* Header Row: 12-Column Grid */}
      <RevealWrapper className="portfolio-grid-container mb-10 md:mb-12">
          <div className="grid grid-cols-12 gap-6 items-end">
            <div className="col-span-12 lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="eyebrow font-mono text-accent">02 / SHORT FORM &amp; REELS</span>
                <span className="h-px w-8 bg-accent/40" />
              </div>
              <h2 className="headline-display text-paper">
                Reels that get your business{" "}
                <span className="italic font-light text-paper">noticed.</span>
              </h2>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:text-right space-y-4">
              <p className="max-w-md lg:ml-auto text-sm sm:text-base text-paper-dim leading-relaxed">
                Short, high-impact videos designed to capture local attention, build trust, and turn everyday viewers into loyal customers.
              </p>
            </div>
          </div>

          {/* 2-Category Tab Bar (Clients first, AI second) + Overflow-Aware Scroll Controls */}
          <div className="flex flex-col gap-5 pt-10 border-t border-line mt-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Short-form reel categories"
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
                      id={`reel-tab-${cat.toLowerCase()}`}
                      aria-selected={isSelected}
                      aria-controls={`reel-panel-${cat.toLowerCase()}`}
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
                          layoutId={shouldReduceMotion ? undefined : "reels-tab-pill"}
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
                    aria-label={`Scroll ${activeCategory} reels left`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper/[0.02] text-paper-dim transition-all duration-200 hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail("right")}
                    disabled={!canScrollRight}
                    aria-label={`Scroll ${activeCategory} reels right`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper/[0.02] text-paper-dim transition-all duration-200 hover:border-accent hover:text-accent disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    →
                  </button>
                </div>
              )}
            </div>

            {/* Active Category Context Line */}
            <p className="text-xs sm:text-sm text-paper-dim/85 font-light max-w-2xl">
              {activeMeta.description}
            </p>
          </div>
      </RevealWrapper>

      {/* Active Category Horizontal Rail (Immediately visible on scroll) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          role="tabpanel"
          id={`reel-panel-${activeCategory.toLowerCase()}`}
          aria-labelledby={`reel-tab-${activeCategory.toLowerCase()}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.65, 0, 0.35, 1] }}
          className="pt-2"
        >
          <div
            ref={setRailRef}
            onScroll={updateScrollBounds}
            className="flex gap-6 lg:gap-7 overflow-x-auto px-[clamp(1.5rem,5vw,6rem)] pb-8 pt-2 scroll-smooth [scroll-snap-type:x_mandatory] [scrollbar-width:thin] [scrollbar-color:rgba(237,234,227,0.2)_transparent]"
          >
            {filteredReels.map((reel) => (
              <ReelTile
                key={reel.id}
                item={reel}
                isActiveReel={activeReelId === reel.id}
                isTouchPreview={touchPreviewId === reel.id && activeReelId === null}
                isUnmuted={unmutedReelId === reel.id}
                onActivateReel={handleActivateReel}
                onTouchPreview={setTouchPreviewId}
                onToggleMute={handleToggleMute}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
