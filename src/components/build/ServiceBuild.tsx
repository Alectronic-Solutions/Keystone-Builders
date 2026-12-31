"use client";

// ServiceBuild: the opening of each service page, with that service's own building.
import { useRef } from "react";
import Button from "@/components/Button";
import { Addition, House, Room, Tower } from "./scenes";
import { useBuild } from "./useBuild";
import css from "./build.module.css";

const SCENES: Record<string, { Scene: () => JSX.Element; note: string; start?: number }> = {
  "new-home-construction": { Scene: House, start: 0.15, note: "Footings, frame, roof, brick, front door." },
  remodeling: { Scene: Room, note: "Same walls, same window. Everything else is new." },
  additions: { Scene: Addition, note: "The roof goes up, a floor goes in, the roof comes back down." },
  commercial: { Scene: Tower, start: 0.3, note: "Finished floors light up while the next one is still going in." },
};

export default function ServiceBuild({ slug, title, intro }: { slug: string; title: string; intro: string }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { Scene, note, start } = SCENES[slug];
  useBuild(track, stage, undefined, start);
  return (
    <section ref={track} className={css.short}>
      <div ref={stage} className={css.stage}>
        <div className={css.scene} aria-hidden="true">
          <div className={css.world}><Scene /></div>
        </div>
        <div className="relative mx-auto flex h-full max-w-content flex-col justify-between px-4 pb-14 pt-28 lg:justify-center lg:gap-10 lg:pt-32">
          <div className="lg:max-w-[28rem]">
            <h1 className="font-display text-[2.25rem] font-bold leading-[1.05] text-primary md:text-6xl">{title}</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink md:text-lg">{intro}</p>
            <Button href="/contact" variant="primary" className="mt-6">Get a written estimate</Button>
          </div>
          <p className="mr-20 max-w-sm border-l-4 border-rust bg-white px-4 py-3 text-ink lg:mr-0">{note}</p>
        </div>
      </div>
    </section>
  );
}
