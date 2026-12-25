"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideo({ className = "" }) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const e = video.current;
    if (!e) {
      return;
    }
    const a = window.matchMedia("(prefers-reduced-motion: reduce)");
    const t = () => {
      if (a.matches) {
        e.pause();
        e.currentTime = 9.6;
      } else {
        e.play().catch(() => {});
      }
    };
    const n = () => setPaused(e.paused);
    t();
    n();
    a.addEventListener("change", t);
    e.addEventListener("play", n);
    e.addEventListener("pause", n);
    return () => {
      a.removeEventListener("change", t);
      e.removeEventListener("play", n);
      e.removeEventListener("pause", n);
    };
  }, []);
  return (
    <div
      className={`relative mx-auto w-full max-w-[560px] ${className}`}
      data-hero-video={paused ? "paused" : "playing"}
    >
      <video
        ref={video}
        className="aspect-square w-full rounded-3xl border border-line object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero/veloline-hero-poster.webp"
        aria-label="Animation: a tangled billing path straightens into one line from visit to payment"
      >
        <source src="/hero/veloline-hero.webm" type="video/webm" />
        <source src="/hero/veloline-hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        className="ring-control"
        style={{
          right: "0.875rem",
          bottom: "0.875rem",
        }}
        aria-label={paused ? "Play the animation" : "Pause the animation"}
        onClick={() => {
          const e = video.current;
          if (e) {
            if (e.paused) {
              e.play().catch(() => {});
            } else {
              e.pause();
            }
          }
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M3.5 1.8v10.4L12 7z" /> : <path d="M3 2h3v10H3zM8 2h3v10H8z" />}
        </svg>
      </button>
    </div>
  );
}
