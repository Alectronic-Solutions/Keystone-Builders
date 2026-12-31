"use client";

// ServiceBuild: the opening of each service page, with that service's own building.
// The pictures are rendered in Blender and live in public/scenes.
import { useCallback, useEffect, useRef } from "react";
import Button from "@/components/Button";
import { SceneFrames, type SceneHandle } from "./SceneFrames";
import { useBuild } from "./useBuild";
import css from "./build.module.css";

const SCENES: Record<string, { dir: string; frames: number; note: string }> = {
  "new-home-construction": { dir: "house", frames: 36, note: "Footings, frame, roof, brick, front door." },
  remodeling: { dir: "kitchen", frames: 30, note: "Same walls, same window. Everything else is new." },
  additions: { dir: "second-story", frames: 30, note: "The roof goes up, a floor goes in, the roof comes back down." },
  commercial: { dir: "office", frames: 30, note: "Finished floors light up while the next one is still going in." },
};

export default function ServiceBuild({ slug, title, intro }: { slug: string; title: string; intro: string }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<SceneHandle>(null);
  const { dir, frames, note } = SCENES[slug];
  const onStep = useCallback((p: number) => scene.current?.to(p * (frames - 1)), [frames]);
  useBuild(track, stage, onStep);
  // Without motion, show the finished work.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) scene.current?.to(frames - 1, true);
  }, [frames]);
  return (
    <section ref={track} className={css.short}>
      <div ref={stage} className={css.stage}>
        <SceneFrames handle={scene} dir={dir} count={frames} width={1200} height={960} className={css.model} />
        <div className="relative mx-auto flex h-full max-w-content flex-col justify-between px-4 pb-14 pt-28 lg:justify-center lg:gap-10 lg:pt-32">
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
