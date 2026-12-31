// ProjectCard: a project photo with the facts underneath, not on top of it.
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden bg-primary/10">
        <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </span>
      <span className="mt-4 block font-display text-xl font-bold leading-snug text-primary group-hover:text-rust group-hover:underline md:text-2xl">{project.title}</span>
      <span className="mt-1.5 block text-ink-soft">{project.value}, {project.timeline}</span>
    </Link>
  );
}
