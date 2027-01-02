// Home: watch a house go up, then prices, a real room before and after, the contract, and questions.
import type { Metadata } from "next";
import Link from "next/link";
import HomeBuild from "@/components/build/HomeBuild";
import { OpeningVideo } from "@/components/home/OpeningVideo";
import Button from "@/components/Button";
import ServiceList from "@/components/ServiceList";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Promises from "@/components/home/Promises";
import FaqSection from "@/components/home/FaqSection";
import CTASection from "@/components/CTASection";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description: "General contractor in the Alder Bluff area. Custom homes, remodels, additions and commercial construction, paid for stage by stage.",
  alternates: { canonical: `${site.url}/` },
};

export default function Home() {
  const kitchen = getProject("denby-kitchen-remodel")!;
  const shot = kitchen.comparisons![0];
  return (
    <>
      <section className="opening" aria-labelledby="hero-heading">
        <OpeningVideo />
        <div className="opening-words">
          <h1 id="hero-heading" className="font-display text-[2.75rem] font-bold leading-[1.02] text-primary sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            You only pay for what&rsquo;s built
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed">
            Custom homes, additions and remodels around Alder Bluff. Each payment comes due after its stage is finished and inspected.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">Get a written estimate</Button>
            <Button href="/projects" variant="outline">See our work</Button>
          </div>
        </div>
      </section>
      <div className="follow">
        <HomeBuild />
      </div>
      <section className="bg-white">
        <div className="mx-auto max-w-content px-4 py-16 md:py-28">
          <h2 className="mb-10 max-w-3xl font-display text-4xl font-bold leading-[1.04] text-primary md:mb-14 md:text-6xl">How long, and how much</h2>
          <ServiceList />
          <p className="mt-6 max-w-2xl text-ink-soft">Ranges cover most jobs. Your number comes from a site visit, in writing, for free.</p>
        </div>
      </section>
      <section className="bg-background">
        <div className="mx-auto grid max-w-content gap-10 px-4 py-16 md:py-28 lg:grid-cols-[1.7fr_1fr] lg:items-center lg:gap-16">
          <BeforeAfterSlider before={shot.before} after={shot.after} />
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.06] text-primary md:text-5xl">Eight weeks in Denby</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{kitchen.challenge}</p>
            <p className="mt-4 text-lg font-semibold text-primary">{kitchen.value}, and the family lived at home the whole time.</p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              <Link className="text-rust underline underline-offset-4" href="/projects/denby-kitchen-remodel">Read how it went</Link>
              <Link className="text-rust underline underline-offset-4" href="/before-after">More before and after</Link>
            </p>
          </div>
        </div>
      </section>
      <Promises />
      <FaqSection />
      <CTASection />
    </>
  );
}
