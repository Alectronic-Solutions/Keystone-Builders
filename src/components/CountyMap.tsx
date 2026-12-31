"use client";

// CountyMap: the four counties as raised blocks. They lift off the map as it scrolls into view.
import { useEffect, useRef } from "react";
import css from "./county.module.css";

const COUNTIES = [
  { name: "Butler", d: "M150 20h150l8 40-4 92H150z", x: 226, y: 92, color: "#c9a96e" },
  { name: "Allegheny", d: "M150 152h154l24 34-14 44 6 40-60 34-40-6-46 14-34-40 12-60z", x: 236, y: 232, color: "#8b3a2a" },
  { name: "Westmoreland", d: "M304 152l70 14 66 60 26 70-30 80-70 34-46-60-6-46 6-34-6-40 14-44z", x: 389, y: 268, color: "#4f6d7a" },
  { name: "Washington", d: "M20 226h120l34 86 46-14 40 6 54-0 6 46-60 44-120 26H20z", x: 134, y: 352, color: "#1c2b3a" },
];

export default function CountyMap() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = box.current?.getBoundingClientRect();
      if (r) box.current?.style.setProperty("--p", Math.min(1, Math.max(0, (window.innerHeight - r.top - r.height * 0.3) / (window.innerHeight * 0.6))).toFixed(3));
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
    <div ref={box} className={css.box} role="img" aria-label="Simple map of the four counties: Butler to the north, Allegheny in the middle, Westmoreland to the east and Washington to the south west.">
      <div className={css.map} aria-hidden="true">
        {COUNTIES.map((c, i) => (
          <div key={c.name} className={css.county} style={{ "--i": i } as React.CSSProperties}>
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <svg key={n} viewBox="0 0 480 430" className={css.sheet} style={{ transform: `translateZ(calc(var(--k) * ${n * 6}px))` }}>
                <path d={c.d} fill={c.color} stroke="#eef1f2" strokeWidth={n === 5 ? 3 : 0} />
                {n < 5 && <path d={c.d} fill="#0d1822" opacity="0.4" />}
                {n === 5 && <text x={c.x} y={c.y} textAnchor="middle" fontSize={c.name === "Westmoreland" ? 17 : 25} fontWeight="700" fill={c.name === "Butler" ? "#1c2b3a" : "#fff"}>{c.name}</text>}
              </svg>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
