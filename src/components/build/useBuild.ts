"use client";

// useBuild: writes scroll progress (0 to 1) to the CSS variable --p while a tall
// track passes the screen. Under reduced motion it is never touched, so the
// stylesheet shows the finished building. `start` skips ahead, so the first view is never an empty lot.
import { useEffect, type RefObject } from "react";

export function useBuild(track: RefObject<HTMLElement | null>, stage: RefObject<HTMLElement | null>, onStep?: (p: number) => void, start = 0) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const t = track.current;
      const s = stage.current;
      if (!t || !s) return;
      const room = Math.max(1, t.offsetHeight - s.offsetHeight);
      const p = start + (1 - start) * Math.min(1, Math.max(0, -t.getBoundingClientRect().top / room));
      s.style.setProperty("--p", p.toFixed(4));
      onStep?.(p);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [track, stage, onStep, start]);
}
