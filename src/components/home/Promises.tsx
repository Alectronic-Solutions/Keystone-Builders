// Promises: what is written into every contract, next to a job site photo.
import Image from "next/image";
import { basePath } from "@/lib/site";

const promises = [
  { title: "The price is fixed in writing", body: "You get the scope and the price line by line. If something changes, we price it and you sign it before anyone picks up a tool." },
  { title: "One project manager", body: "The person who walks your site is the person you call. They run the job from the first visit to the last walkthrough." },
  { title: "A note every Friday", body: "Photos, what got done, what's next and the running total." },
  { title: "Two years of cover", body: "If our work isn't right, we come back and fix it. That's in the contract too." },
];

export default function Promises() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-content gap-12 px-4 py-16 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-4xl font-bold leading-[1.04] text-white md:text-6xl">What the contract says</h2>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden">
            <Image src={`${basePath}/images/crew-engineers.jpg`} alt="Two builders in hard hats reading a set of plans on site" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ol>
          {promises.map((p) => (
            <li key={p.title} className="border-t border-white/30 py-8 first:border-0 first:pt-0">
              <h3 className="font-display text-2xl font-bold text-accent md:text-3xl">{p.title}</h3>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-white/90">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
