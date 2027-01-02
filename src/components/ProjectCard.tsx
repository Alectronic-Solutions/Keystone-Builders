// ProjectCard: a project photo with the facts underneath, not on top of it.
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`group block ${wide ? "lg:grid lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-10" : ""}`}>
      <span className={`relative block overflow-hidden bg-primary/10 ${wide ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Image src={project.image} alt="" fill sizes={wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover" />
      </span>
      <span className={`block ${wide ? "mt-5 lg:mt-0" : "mt-5"}`}>
        <span className={`block font-display font-bold leading-snug text-primary group-hover:text-rust group-hover:underline ${wide ? "text-2xl md:text-4xl md:leading-tight" : "text-2xl"}`}>{project.title}</span>
        <span className="mt-3 block max-w-[52ch] leading-relaxed text-ink-soft">{project.summary}</span>
        <span className="mt-4 block border-t border-primary/25 pt-3 font-semibold text-primary">{project.value} and {project.timeline}</span>
      </span>
    </Link>
  );
}
