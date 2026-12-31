"use client";

// HomeBuild: the opening. A house goes up as you scroll, next to what you would have paid by then.
import { useCallback, useRef, useState } from "react";
import Button from "@/components/Button";
import { newHomeDraws } from "@/lib/payments";
import { House } from "./scenes";
import { useBuild } from "./useBuild";
import css from "./build.module.css";

const STARTS = [0, 0.3, 0.46, 0.67, 0.9];

export default function HomeBuild() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(4);
  const onStep = useCallback((p: number) => setStep(STARTS.filter((s) => p >= s).length - 1), []);
  useBuild(track, stage, onStep, 0.15);
  const paid = newHomeDraws.slice(0, step + 1).reduce((sum, d) => sum + d.share, 0);

  return (
    <section ref={track} className={css.track}>
      <div ref={stage} className={css.stage}>
        <div className={css.scene} aria-hidden="true">
          <div className={css.world}>
            <House />
          </div>
        </div>
        <div className="relative mx-auto flex h-full max-w-content flex-col justify-between px-4 pb-12 pt-28 lg:justify-center lg:gap-10 lg:pb-10 lg:pt-32">
          <div className="lg:max-w-[30rem]">
            <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] text-primary sm:text-6xl lg:text-7xl">
              You only pay for what&rsquo;s built
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink md:text-lg">
              Custom homes, additions and remodels around Pittsburgh. Each payment comes due after its stage is finished and inspected.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">Get a written estimate</Button>
              <Button href="/projects" variant="outline" className="max-sm:hidden">See our work</Button>
            </div>
          </div>
          <div className="mr-16 border-l-4 border-rust bg-white p-4 sm:mr-0 sm:w-[24rem] lg:p-6">
            <p className="flex items-baseline justify-between gap-4 text-primary">
              <span className="font-semibold">{newHomeDraws[step].stage}</span>
              <span className="whitespace-nowrap text-ink-soft">Month {newHomeDraws[step].month}</span>
            </p>
            <div className="mt-3 h-3 bg-primary/15" aria-hidden="true">
              <div className="h-full origin-left bg-rust transition-transform duration-500" style={{ transform: `scaleX(${paid / 100})` }} />
            </div>
            <p className="mt-2 text-ink"><b className="font-display text-2xl text-rust">{paid}%</b> paid so far</p>
            <p className="mt-1 text-sm text-ink-soft max-lg:hidden">An example schedule for a new home. Yours is written into your contract.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
