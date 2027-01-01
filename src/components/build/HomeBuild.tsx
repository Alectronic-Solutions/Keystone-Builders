"use client";

// HomeBuild: the opening. A house goes up as you scroll, next to what you would have paid by then.
import { useCallback, useRef, useState } from "react";
import Button from "@/components/Button";
import { newHomeDraws } from "@/lib/payments";
import type { Path } from "@/lib/photo-gl";
import { PhotoScene, type PhotoHandle } from "./PhotoScene";
import { useBuild } from "./useBuild";
import css from "./build.module.css";

const STARTS = [0, 0.3, 0.46, 0.74, 0.9];

/** Each stage's photo (public/photos/house): foundation, frame, roof and windows, finished. */
const SHOTS = [0.16, 0.3, 0.46, 0.74, 1];
const START = 0.16;
// One slow walk toward the house. The last three photos share the camera, so the house changes in place.
const walk: Path = (i, p) => {
  const t = i === 0 ? p : (i - 1 + p) / 3;
  return { z: 0.25 * t, zoom: 1 + 0.08 * t };
};

export default function HomeBuild() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(4);
  const scene = useRef<PhotoHandle>(null);
  const onStep = useCallback((p: number) => {
    const n = Math.min(3, SHOTS.filter((s) => p >= s).length - 1);
    scene.current?.to(n, (p - SHOTS[n]) / (SHOTS[n + 1] - SHOTS[n]));
    setStep(STARTS.filter((s) => p >= s).length - 1);
  }, []);
  useBuild(track, stage, onStep, START);
  const paid = newHomeDraws.slice(0, step + 1).reduce((sum, d) => sum + d.share, 0);

  return (
    <section ref={track} className={css.track}>
      <div ref={stage} className={css.stage}>
        <PhotoScene handle={scene} dir="house" count={4} width={1300} height={1200} turn="rise" path={walk} phone="(max-width: 1023px)" className={css.model} />
        <div className={`relative mx-auto flex h-full max-w-content flex-col justify-between px-4 pb-12 pt-28 lg:justify-center lg:gap-10 lg:pb-10 lg:pt-32 ${css.words}`}>
          <div className="lg:max-w-[30rem]">
            <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] text-primary sm:text-6xl lg:text-7xl">
              You only pay for what&rsquo;s built
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink md:text-lg">
              Custom homes, additions and remodels around Alder Bluff. Each payment comes due after its stage is finished and inspected.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">Get a written estimate</Button>
              <Button href="/projects" variant="outline" className="max-sm:hidden">See our work</Button>
            </div>
          </div>
          <div className="mr-16 bg-white p-4 sm:mr-0 sm:w-[24rem] lg:p-6">
            <p className="flex items-baseline justify-between gap-4 text-primary">
              <span className="font-semibold">{newHomeDraws[step].stage}</span>
              <span className="whitespace-nowrap text-ink-soft">Month {newHomeDraws[step].month}</span>
            </p>
            <div className="mt-3 h-3 bg-primary/15" aria-hidden="true">
              <div className="h-full origin-left bg-rust transition-transform duration-500" style={{ transform: `scaleX(${paid / 100})` }} />
            </div>
            <p className="mt-2 text-ink"><b className="font-display text-2xl text-rust">{paid}%</b> paid so far</p>
            <p data-extra className="mt-1 text-sm text-ink-soft max-lg:hidden">An example schedule for a new home. Yours is written into your contract.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
