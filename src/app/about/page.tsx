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
    title: "Craftsmanship",
    body: "We build the way we would build for our own families. Details matter, and we do not cut corners where no one is looking.",
  },
  {
    title: "Communication",
    body: "You hear from us every week. No chasing, no guessing where your project stands.",
  },
  {
    title: "Integrity",
    body: "We give you an honest estimate and an honest timeline, then we do what we said we would do.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ParallaxPageHeader
        title="One truck in 2009. Four crews now."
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
                across the region. Every project still gets a dedicated project manager and
                the same crews who built our reputation.
              </p>
              <p>
                We are licensed, insured, and proud to call Alder Bluff home.
                When you hire Keystone, you are hiring neighbors who plan to be
                here for the long haul.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Values. */}
      <Section tone="white">
        <SectionHeading
          title="What we stand for"
          intro="Three things we hold each other to."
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
          title="Licensed, insured, and accountable"
          intro="Ask us for the certificates and we send them the same day."
        />
        <div className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {[
            { label: "License", value: site.license },
            { label: "Insurance", value: "General Liability and Workers Comp" },
            { label: "Service area", value: `${site.serviceArea} and Merrow County` },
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
