// Projects page: two large jobs lead, the rest sit in pairs between them.
import type { Metadata } from "next";
import { basePath, site } from "@/lib/site";
import ParallaxPageHeader from "@/components/ParallaxPageHeader";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Custom homes, remodels, additions, and commercial projects built by Keystone Builders across the Alder Bluff area.",
  alternates: {
    canonical: `${site.url}/projects/`,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <ParallaxPageHeader
        title="Projects across the Alder Bluff area"
        intro="A selection of recent homes, remodels, and commercial builds. Each one delivered on the scope and schedule we committed to."
        image={`${basePath}/images/home-exterior-glass.jpg`}
        imageAlt="Modern custom home completed by Keystone Builders in Alder Bluff"
      />

      <div className="bg-background">
        <div className="mx-auto max-w-content px-4 py-16 md:py-24">
          <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20">
            {projects.map((project, i) => (
              <Reveal as="li" key={project.slug} className={i % 5 === 0 ? "md:col-span-2" : ""}>
                <ProjectCard project={project} wide={i % 5 === 0} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <CTASection />
    </>
  );
}
