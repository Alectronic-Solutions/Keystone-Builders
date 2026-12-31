// Areas We Serve: Pittsburgh suburb list for local SEO with a map embed.
import type { Metadata } from "next";
import Link from "next/link";
import { basePath } from "@/lib/site";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import CountyMap from "@/components/CountyMap";
import CTASection from "@/components/CTASection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Areas We Serve",
  description:
    "Keystone Builders serves homeowners and businesses across Greater Pittsburgh, including Allegheny, Butler, Westmoreland, and Washington counties.",
  alternates: {
    canonical: `${site.url}/areas/`,
  },
};

const counties = [
  {
    name: "Allegheny County",
    communities: [
      "Pittsburgh",
      "Shadyside",
      "Squirrel Hill",
      "Mount Lebanon",
      "Fox Chapel",
      "Sewickley",
      "Upper St. Clair",
      "Bethel Park",
      "North Hills",
      "McCandless",
      "Gibsonia",
      "Wexford",
      "Ross Township",
    ],
  },
  {
    name: "Butler County",
    communities: [
      "Cranberry Township",
      "Mars",
      "Valencia",
      "Zelienople",
      "Butler",
      "Saxonburg",
      "Adams Township",
    ],
  },
  {
    name: "Westmoreland County",
    communities: [
      "Murrysville",
      "Penn Township",
      "Harrison City",
      "Greensburg",
      "Latrobe",
      "Irwin",
      "North Huntingdon",
    ],
  },
  {
    name: "Washington County",
    communities: [
      "Peters Township",
      "Canonsburg",
      "McMurray",
      "Cecil Township",
      "South Fayette",
      "Bridgeville",
      "Washington",
    ],
  },
];

export default function AreasPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Serving Greater Pittsburgh"
        intro="Keystone Builders works across four counties in southwestern Pennsylvania. If you are in or near the communities listed below, we can come to you."
        image={`${basePath}/images/home-exterior-modern.jpg`}
        imageAlt="Finished custom home in the Greater Pittsburgh area"
      />

      {/* County grids. */}
      <Section tone="linen">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <CountyMap />
          <div>
            <SectionHeading title="Four counties, one crew list" intro="Most jobs are within an hour of downtown Pittsburgh." />
            <p className="mt-6 text-ink-soft">
              Just outside the lines?{" "}
              <Link href="/contact" className="font-semibold text-rust underline underline-offset-4">Ask anyway</Link>. For a big enough job we travel.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-x-14 md:grid-cols-2">
          {counties.map((county) => (
            <div key={county.name} className="border-t-2 border-primary py-8">
              <h2 className="font-display text-2xl font-bold text-primary md:text-3xl">{county.name}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{county.communities.join(", ")}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
