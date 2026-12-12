"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const ingredients = [
  { name: "Oud", origin: "Assam, India", text: "Aged resinous wood, smoky and impossibly deep." },
  { name: "Saffron", origin: "Khorasan, Iran", text: "Hand-picked threads that lend a leathery, golden spark." },
  { name: "Jasmine", origin: "Grasse, France", text: "Harvested at dawn, when the blossoms are most luminous." },
  { name: "Amber", origin: "Baltic Coast", text: "Warm, resinous and glowing like late afternoon light." },
  { name: "Sandalwood", origin: "Mysore, India", text: "Creamy, soft and endlessly smooth — the quiet finish." },
];

export default function Ingredients() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // clip-path wipe on the heading, tied to scroll
      gsap.fromTo(
        ".ing-title",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 30%", scrub: true },
        }
      );

      // each divider line draws in
      gsap.utils.toArray<HTMLElement>(".ing-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: line, start: "top 90%" },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="px-6 py-40 md:px-12">
      <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Raw materials</p>
      <h2 className="ing-title mt-6 font-display text-6xl leading-none md:text-[10vw]">
        Sourced from <span className="italic text-gold">the edge</span> of the earth
      </h2>

      <ul className="mt-24">
        {ingredients.map((ing) => (
          <li key={ing.name} data-cursor className="group relative py-8">
            <div className="ing-line absolute inset-x-0 top-0 h-px bg-white/15" />
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h3 className="font-display text-6xl text-bone/80 transition-all duration-700 ease-out group-hover:translate-x-6 group-hover:text-gold md:text-8xl">
                {ing.name}
              </h3>
              <div className="max-w-xs transition-all duration-700 md:translate-x-6 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{ing.origin}</p>
                <p className="mt-2 text-sm text-bone/60">{ing.text}</p>
              </div>
            </div>
          </li>
        ))}
        <li className="ing-line h-px bg-white/15" />
      </ul>
    </section>
  );
}
