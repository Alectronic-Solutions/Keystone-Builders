// Promises: the contract itself, as a sheet on the desk. It gets signed as you read down it.
import css from "@/components/alive.module.css";

const clauses = [
  { title: "The price is fixed in writing", body: "You get the scope and the price line by line. If something changes, we price it and you sign it before anyone picks up a tool." },
  { title: "One project manager", body: "The person who walks your site is the person you call. They run the job from the first visit to the last walkthrough." },
  { title: "A note every Friday", body: "Photos, what got done, what's next and the running total." },
  { title: "Two years of cover", body: "If our work isn't right, we come back and fix it at no charge." },
];

const SIGNATURES = [
  { who: "You", d: ["M6 44C14 18 24 8 26 16C29 28 12 52 20 50C30 47 36 26 42 28C48 31 36 46 44 46C54 45 58 24 64 28C68 32 58 47 66 45C78 42 82 12 90 10C95 11 82 40 88 45C96 49 104 30 110 30C116 31 106 46 114 45C124 43 128 28 136 30C140 33 132 46 142 44C152 42 160 36 174 34", "M30 56C76 50 128 49 180 52"] },
  { who: "Keystone", d: ["M10 12C12 24 10 40 8 52M34 10C26 20 16 28 10 32C20 32 30 44 42 50C50 52 54 38 60 36C66 36 58 50 66 48C76 46 76 32 84 33C90 35 80 49 88 48C100 45 102 20 108 12C112 8 110 30 104 48C112 36 120 32 122 38C122 44 120 50 128 47C138 43 146 36 166 38", "M96 24C108 22 120 21 134 21"] },
];

export default function Promises() {
  return (
    <section className="overflow-hidden bg-primary">
      <div className="mx-auto grid max-w-content gap-12 px-4 py-16 md:py-28 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="font-display text-4xl font-bold leading-[1.04] text-white md:text-6xl">What the contract says</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">Four things are in every one we write, whether the job is a bathroom or a whole house. Take it home and read it before you sign.</p>
        </div>
        <div className="relative">
          <div className={css.under} aria-hidden="true" />
          <div className={`${css.sheet} px-6 py-10 sm:px-12 md:px-16 md:py-16`}>
            <ol className="space-y-9">
              {clauses.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[2rem_1fr] sm:grid-cols-[3rem_1fr]">
                  <span className="pt-1 font-display text-xl font-bold text-rust md:text-2xl" aria-hidden="true">{i + 1}.</span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-primary md:text-[1.75rem]">{c.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-ink-soft">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-14 grid grid-cols-2 gap-6 sm:gap-12" aria-hidden="true">
              {SIGNATURES.map((s) => (
                <div key={s.who}>
                  <svg viewBox="0 0 190 62" className={`${css.pen} w-full max-w-[14rem]`}>
                    {s.d.map((d) => <path key={d} d={d} pathLength={1} />)}
                  </svg>
                  <p className="border-t border-primary pt-2 text-ink-soft">{s.who}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
