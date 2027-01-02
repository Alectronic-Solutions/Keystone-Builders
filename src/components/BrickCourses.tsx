"use client";

// BrickCourses: a run of real bricks (public/images/bricks.avif holds ten). They drop into place, left to right, with the first bit of scroll.
import { useEffect, useRef } from "react";
import { asset } from "@/lib/site";
import css from "./bricks.module.css";

const PER_ROW = 19;
const ROWS = 3;

export default function BrickCourses() {
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, window.scrollY / Math.min(320, Math.max(120, document.body.scrollHeight - window.innerHeight)));
      wall.current?.style.setProperty("--p", p.toFixed(3));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={wall} className={css.wall} style={{ "--bricks": `url(${asset("/images/bricks.avif")})` } as React.CSSProperties} aria-hidden="true">
      {Array.from({ length: PER_ROW * ROWS }, (_, i) => {
        const row = ROWS - 1 - Math.floor(i / PER_ROW);
        const col = i % PER_ROW;
        // The bottom course is already down. The rest follow in order.
        const at = row === ROWS - 1 ? -1 : ((ROWS - 2 - row) * PER_ROW + col) / (PER_ROW * (ROWS - 1)) * 0.75;
        return (
          <i key={i} className={css.brick} style={{ "--at": at, "--row": row, "--col": col - (row % 2 ? 0.5 : 0), "--pick": (i * 7 + row * 3) % 10 } as React.CSSProperties} />
        );
      })}
    </div>
  );
}
