// Warranty: what the two-year workmanship warranty covers and how to make a claim.
import type { Metadata } from "next";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { basePath, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Warranty",
  description:
    "Keystone Builders backs every project with a two-year written workmanship warranty. See what is covered and how to request service.",
  alternates: { canonical: `${site.url}/warranty/` },
};

const covered = [
  "Framing, structural carpentry, and installed trim",
  "Drywall cracks and nail pops beyond normal settling",
  "Tile, grout, and stone installed by our crews",
  "Plumbing and electrical work performed under our contract",
  "Doors, windows, and cabinetry that bind, sag, or fall out of adjustment",
  "Roofing and flashing installed as part of your project",
];

const notCovered = [
  "Normal wear, cosmetic scuffs, and paint touch-ups after move-in",
  "Damage from storms, flooding, or other events outside our control",
  "Changes or repairs made by other contractors after completion",
  "Owner-supplied materials and appliances (covered by their makers)",
  "Natural movement in wood and stone within industry tolerances",
];

const claimSteps = [
  { title: "Tell us what you see", body: `Call ${site.phoneDisplay} or email ${site.email} with a short description and a photo if you can.` },
  { title: "We schedule a visit", body: "A project manager contacts you within two business days to look at the issue in person." },
  { title: "We make it right", body: "Covered repairs are scheduled at no cost to you, done by the same crews who built your project." },
];

export default function WarrantyPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Two years, in writing"
        intro="Every Keystone project comes with a written two-year workmanship warranty. If something we built is not right, we come back and fix it."
        image={`${basePath}/images/framing-wood-house.jpg`}
        imageAlt="Completed framing of a two-story home"
      />

      <Section tone="linen">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">We come back for</h2>
            <ul className="mt-6 border-t-2 border-primary">
              {covered.map((c) => (
                <li key={c} className="border-b border-primary/20 py-4 text-lg text-ink">{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-primary md:pt-2">What it does not cover</h2>
            <ul className="mt-6 border-t border-primary/40">
              {notCovered.map((c) => (
                <li key={c} className="border-b border-primary/20 py-3.5 text-ink-soft">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading title="If something is not right" />
            <p className="mt-6 leading-relaxed text-ink-soft">
              Windows, roofing, fixtures and appliances also carry their own makers&apos; warranties. We hand you those papers at the final walkthrough and help you register them in your name.
            </p>
          </div>
          <ol className="border-t-2 border-primary">
            {claimSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] border-b border-primary/20 py-6">
                <span aria-hidden="true" className="font-display text-3xl font-bold leading-none text-rust">{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-primary md:text-2xl">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CTASection
        title="Build with a contractor who comes back"
        intro="Our warranty is part of every contract, not an upsell. Start with a free site visit and written estimate."
      />
    </>
  );
}
