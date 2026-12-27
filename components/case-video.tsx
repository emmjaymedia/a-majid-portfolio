"use client";

import { useEffect, useRef } from "react";
import type { Film } from "@/data/case-study";

/** A muted loop that only plays while on screen, and stays on its poster with Reduce Motion. */
export function CaseVideo({ film, preload = false }: { film: Film; preload?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !reduced.matches) node.play().catch(() => undefined);
      else node.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: "120px" });
    observer.observe(node);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={video}
      src={film.src}
      poster={film.poster}
      width={film.width}
      height={film.height}
      aria-label={film.alt}
      muted
      loop
      playsInline
      preload={preload ? "auto" : "metadata"}
      crossOrigin="anonymous"
    />
  );
}
