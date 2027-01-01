"use client";

// ServiceBuild: the opening of each service page, with that service's own building.
// A job under way, then a finished one. The photos live in public/photos.
import { useCallback, useEffect, useRef } from "react";
import Button from "@/components/Button";
import type { Path } from "@/lib/photo-gl";
import { PhotoScene, type PhotoHandle } from "./PhotoScene";
import { useBuild } from "./useBuild";
import css from "./build.module.css";

const SCENES: Record<string, { dir: string; photos: number; note: string }> = {
  "new-home-construction": { dir: "house", photos: 4, note: "Foundation, frame, roof and windows, siding." },
  remodeling: { dir: "kitchen", photos: 2, note: "Same kitchen, same window. Everything else is new." },
  additions: { dir: "second-story", photos: 2, note: "First, framing and sheathing. Keep scrolling for the finished outside." },
  commercial: { dir: "office", photos: 2, note: "First, the structure going up. Keep scrolling for a finished building." },
};
const walk: Path = (_, p) => ({ z: 0.22 * p, zoom: 1 + 0.08 * p });

export default function ServiceBuild({ slug, title, intro }: { slug: string; title: string; intro: string }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<PhotoHandle>(null);
  const { dir, photos, note } = SCENES[slug];
  const onStep = useCallback((p: number) => {
    const at = Math.min(p, 0.999) * photos;
    scene.current?.to(Math.floor(at), at % 1);
  }, [photos]);
  useBuild(track, stage, onStep);
  // Without motion, show the finished work.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) scene.current?.to(photos - 1, 0, true);
  }, [photos]);
  return (
    <section ref={track} className={css.short}>
      <div ref={stage} className={css.stage}>
        <PhotoScene handle={scene} dir={dir} count={photos} width={1300} height={1200} turn="rise" path={walk} phone="(max-width: 1023px)" className={css.model} />
        <div className={`relative mx-auto flex h-full max-w-content flex-col justify-between px-4 pb-14 pt-28 lg:justify-center lg:gap-10 lg:pt-32 ${css.words}`}>
          <div className="lg:max-w-[28rem]">
            <h1 className="font-display text-[2.25rem] font-bold leading-[1.05] text-primary md:text-6xl">{title}</h1>
            <p className="mt-4 max-w-md lg:max-w-[25rem] text-base leading-relaxed text-ink md:text-lg">{intro}</p>
            <Button href="/contact" variant="primary" className="mt-6">Get a written estimate</Button>
          </div>
          <p className="mr-20 max-w-sm bg-white px-4 py-3 text-ink lg:mr-0">{note}</p>
        </div>
      </div>
    </section>
  );
}
