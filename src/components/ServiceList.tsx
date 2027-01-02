// ServiceList: what we build, drawn as a build schedule on one shared 14 month scale, with what it usually costs.
import Link from "next/link";
import { services } from "@/lib/services";
import css from "./alive.module.css";

type Terms = { time: string; cost: string; from: number; to: number };

// from and to are months, for the schedule bar.
const TERMS: Record<string, Terms> = {
  "new-home-construction": { time: "9 to 14 months", cost: "$650K to $2M+", from: 9, to: 14 },
  remodeling: { time: "6 to 16 weeks", cost: "$45K to $250K+", from: 1.4, to: 3.7 },
  additions: { time: "4 to 7 months", cost: "$150K to $500K+", from: 4, to: 7 },
  commercial: { time: "2 to 6 months", cost: "$250K to $3M+", from: 2, to: 6 },
};

export default function ServiceList() {
  return (
    <>
      <ul>
        {services.map((s) => {
          const t = TERMS[s.slug];
          return (
            <li key={s.slug} className="border-t-2 border-primary last:border-b-2">
              <Link href={`/services/${s.slug}`} className="group grid gap-x-12 gap-y-5 py-7 md:py-9 lg:grid-cols-[1fr_1.35fr] lg:items-center">
                <span>
                  <span className="font-display text-2xl font-bold leading-tight text-primary group-hover:text-rust group-hover:underline md:text-4xl">{s.title}</span>
                  <span className="mt-2 block max-w-md text-ink-soft">{s.short}</span>
                </span>
                <span>
                  <span className="flex flex-wrap items-baseline justify-between gap-x-6 text-xl font-semibold text-primary">
                    <span><span className="sr-only">Usually takes </span>{t.time}</span>
                    <span><span className="sr-only">Usually costs </span>{t.cost}</span>
                  </span>
                  <span className={`${css.lane} mt-3`} style={{ "--from": t.from, "--to": t.to } as React.CSSProperties} aria-hidden="true">
                    <i className={`${css.bar} ${css.sure}`} />
                    <i className={`${css.bar} ${css.maybe}`} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-ink-soft" aria-hidden="true">Each line on the schedule is one month. Solid is the shortest job, striped is how far a big one can run.</p>
    </>
  );
}
