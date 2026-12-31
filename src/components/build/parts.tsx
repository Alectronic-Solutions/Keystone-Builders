// parts: the few flat pieces every 3D building on this site is made from.
// x runs right, y runs up, z runs toward the viewer. All sizes are in pixels.
import type { CSSProperties, ReactNode } from "react";
import css from "./build.module.css";

type Skin = { t: string; style?: CSSProperties; children?: ReactNode };
const cls = (t: string, extra = "") => `${css.face} ${t.split(" ").map((n) => css[n]).join(" ")} ${extra}`;

/** A wall facing the viewer. x and y are its lower left corner. */
export function Front({ x, y, z, w, h, t, style, children }: Skin & { x: number; y: number; z: number; w: number; h: number }) {
  return <i className={cls(t)} style={{ width: w, height: h, transform: `translate3d(${x}px, ${-(y + h)}px, ${z}px)`, ...style }}>{children}</i>;
}

/** A wall facing right, running back from z. */
export function Side({ x, y, z, d, h, t, style }: Skin & { x: number; y: number; z: number; d: number; h: number }) {
  return <i className={cls(t, css.shade)} style={{ width: d, height: h, transform: `translate3d(${x}px, ${-(y + h)}px, ${z}px) rotateY(90deg)`, ...style }} />;
}

/** A flat top. z is its back edge. */
export function Top({ x, y, z, w, d, t, style }: Skin & { x: number; y: number; z: number; w: number; d: number }) {
  return <i className={cls(t)} style={{ width: w, height: d, transform: `translate3d(${x}px, ${-y}px, ${z}px) rotateX(90deg)`, ...style }} />;
}

/** A sloped plane from a high edge (y1, z1) to a low edge (y2, z2). */
export function Slope({ x, w, y1, z1, y2, z2, t, style }: Skin & { x: number; w: number; y1: number; z1: number; y2: number; z2: number }) {
  const len = Math.hypot(y1 - y2, z2 - z1);
  const a = (Math.atan2(z2 - z1, y1 - y2) * 180) / Math.PI;
  return <i className={cls(t)} style={{ width: w, height: len, transform: `translate3d(${x}px, ${-y1}px, ${z1}px) rotateX(${a}deg)`, ...style }} />;
}

/** The three visible faces of a block. z is its front. */
export function Block({ x, y, z, w, h, d, t, top }: { x: number; y: number; z: number; w: number; h: number; d: number; t: string; top?: string }) {
  return (
    <>
      <Front x={x} y={y} z={z} w={w} h={h} t={t} />
      <Side x={x + w} y={y} z={z} d={d} h={h} t={t} />
      <Top x={x} y={y + h} z={z - d} w={w} d={d} t={top ?? t} />
    </>
  );
}

/** Parts that arrive together. `at` is where in the scroll they start, `from` is how far above they start. */
export function Arrive({ at, over = 0.1, from = 120, out, children }: { at: number; over?: number; from?: number; out?: number; children: ReactNode }) {
  const k = `clamp(0, (var(--p) - ${at}) / ${over}, 1)`;
  return (
    <div className={css.group} style={{ "--k": out === undefined ? k : `calc(${k} * (1 - clamp(0, (var(--p) - ${out}) / 0.06, 1)))`, "--from": `${-from}px` } as CSSProperties}>
      {children}
    </div>
  );
}
