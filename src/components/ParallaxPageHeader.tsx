// ParallaxPageHeader: page title on a brick wall. The top courses lay themselves as you scroll, and a wide photo of the work sits under the wall.
import type { ReactNode } from "react";
import Image from "next/image";
import BrickCourses from "@/components/BrickCourses";

export default function ParallaxPageHeader({ title, intro, image, imageAlt = "" }: { title: string; intro?: ReactNode; image?: string; imageAlt?: string }) {
  return (
    <>
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-content px-4 pb-10 pt-32 md:pb-14 md:pt-44">
          <h1 className="max-w-4xl font-display text-[2.6rem] font-bold leading-[1.02] text-white text-balance md:text-7xl">{title}</h1>
          {intro && <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">{intro}</p>}
        </div>
        <BrickCourses />
      </section>
      {image && (
        <div className="relative h-[46svh] overflow-hidden bg-primary md:h-[72svh]">
          <Image src={image} alt={imageAlt} fill sizes="100vw" loading="eager" className="object-cover" />
        </div>
      )}
    </>
  );
}
