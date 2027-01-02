// Financing: common ways clients pay for larger projects, and how payments line up with the build.
import type { Metadata } from "next";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import PaymentSlider from "@/components/PaymentSlider";
import Button from "@/components/Button";
import CTASection from "@/components/CTASection";
import { newHomeDraws, remodelDraws } from "@/lib/payments";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financing",
  description:
    "Common ways Keystone Builders clients finance custom homes, additions, and remodels, plus how our milestone payment schedule works.",
  alternates: { canonical: `${site.url}/financing/` },
};

const options = [
  {
    title: "Home equity line of credit",
    bestFor: "Remodels and additions",
    body: "Borrow against the equity in your current home and draw funds as milestones are reached. Interest is typically paid only on what you use.",
  },
  {
    title: "Renovation loan",
    bestFor: "Major remodels and purchases",
    body: "Loans based on the home's value after the work is done, which can help when current equity alone will not cover the project.",
  },
  {
    title: "Construction-to-permanent loan",
    bestFor: "New custom homes",
    body: "One loan that funds the build in stages and converts to a standard mortgage when your home is complete, with a single closing.",
  },
];

export default function FinancingPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Ways to pay for your project"
        intro="Most of our clients finance larger projects. Here are the options they use most, and how our payment schedule fits around them."
      />

      <Section tone="linen">
        <SectionHeading
          title="Common financing options"
          intro="We are a builder, not a lender. We are glad to talk with your bank and provide the budgets, drawings, and schedules they ask for."
        />
        <ul className="mt-12">
          {options.map((o, i) => (
            <Reveal as="li" key={o.title} delay={i * 0.08} className="grid gap-x-10 gap-y-2 border-t-2 border-primary py-8 md:grid-cols-[1fr_1fr_1.6fr]">
              <h3 className="font-display text-xl font-bold text-primary">{o.title}</h3>
              <p className="font-semibold text-rust">Best for {o.bestFor.toLowerCase()}</p>
              <p className="text-base leading-relaxed text-ink-soft">{o.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="primary">
        <PaymentSlider />
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              title="Pay as the work gets done"
              intro="Payments follow construction milestones written into your contract, so you never pay ahead of finished, inspected work. Lenders like this structure because it matches how construction draws are released."
            />
            <Reveal className="mt-8">
              <Button href="/contact" variant="primary">Start with a free estimate</Button>
            </Reveal>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            {[
              { name: "New home", draws: newHomeDraws },
              { name: "Remodel", draws: remodelDraws },
            ].map((s) => (
              <div key={s.name}>
                <h3 className="font-display text-2xl font-bold text-primary">{s.name}</h3>
                <ol className="mt-4">
                  {s.draws.map((d) => (
                    <li key={d.stage} className="border-t border-primary/25 py-3">
                      <span className="flex justify-between gap-4"><span>{d.stage}</span><b className="font-display text-xl text-rust">{d.share}%</b></span>
                      <span aria-hidden="true" className="mt-2 block h-1.5 bg-rust" style={{ width: `${d.share * 2.5}%` }} />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <p className="text-ink-soft sm:col-span-2">Example schedules. Yours is agreed before you sign.</p>
          </div>
        </div>
      </Section>

      <CTASection
        title="Know your number before you apply"
        intro="A written, itemized estimate is the first thing any lender will ask for. We provide one free after a site visit."
      />
    </>
  );
}
