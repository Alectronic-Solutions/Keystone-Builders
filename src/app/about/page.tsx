// About page: company story, values, credentials, and proof.
import type { Metadata } from "next";
import Image from "next/image";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { site, basePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Keystone Builders is a family-owned general contractor serving the Alder Bluff area since 2009.",
  alternates: {
    canonical: `${site.url}/about/`,
  },
};

const values = [
  {
    title: "You see it before it is covered",
    body: "Wiring, plumbing and framing are photographed before the drywall goes up. You keep the photos, and so does the next electrician.",
  },
  {
    title: "A note every Friday",
    body: "What got done, what is next, and the running total against your contract. It comes from the person running your job.",
  },
  {
    title: "Changes are priced first",
    body: "If you change your mind, or we find rot behind a wall, you get a price and a new date to sign before anyone picks up a tool.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ParallaxPageHeader
        title="One truck then, four crews now"
        intro="Still family owned, still in Alder Bluff, and the owner still walks every job."
        image={`${basePath}/images/crew-working.jpg`}
        imageAlt="Keystone Builders crew at work on an Alder Bluff construction site"
      />

      {/* Story. */}
      <Section tone="linen">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
            <Image
              src={`${basePath}/images/foundation-crew.jpg`}
              alt="Keystone Builders crew working on a residential foundation"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading title="Our story" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
              <p>
                Keystone Builders started in {site.foundedYear} with a single
                crew and a used truck, doing kitchens around {site.serviceArea}.
              </p>
              <p>
                Today we build custom homes, additions, and commercial spaces
                across the region. Each job has one project manager, and our four crews have
                worked together for most of that time.
              </p>
              <p>
                The owner lives four streets from the shop. If something we built
                leaks, you know where to find us.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Values. */}
      <Section tone="white">
        <SectionHeading
          title="How we run a job"
          intro="Ask any of our crews and you should hear the same three answers."
        />
        <div className="mt-12 grid gap-x-12 md:grid-cols-3">
          {values.map((value, i) => (
            <Reveal
              key={value.title}
              delay={i * 0.08}
              className="border-t-2 border-primary py-7"
            >
              <h3 className="font-display text-xl font-bold text-primary">
                {value.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {value.body}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Credentials. */}
      <Section tone="linen">
        <SectionHeading
          title="The paperwork"
          intro="Ask us for the certificates and we send them the same day."
        />
        <div className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {[
            { label: "License", value: site.license },
            { label: "Insurance", value: "General Liability and Workers Comp" },
            { label: "Service area", value: "Alder Bluff and Merrow County" },
            { label: "Warranty", value: `${site.warranty} workmanship warranty` },
          ].map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 0.06}
              className="flex flex-wrap justify-between gap-x-6 border-t border-primary/25 py-4"
            >
              <p className="text-sm font-semibold text-ink-soft">
                {item.label}
              </p>
              <p className="mt-2 font-semibold text-primary">{item.value}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
