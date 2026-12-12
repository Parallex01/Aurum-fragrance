"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { perfumes } from "@/data/perfumes";
import Reveal from "@/components/ui/Reveal";

const hero = perfumes.find((p) => p.slug === "aurum-oud") ?? perfumes[0];

const layers = [
  { numeral: "I", label: "Top", sub: "First impression · 0–15 min", notes: hero.notes.top },
  { numeral: "II", label: "Heart", sub: "The soul · 15 min – 3 hrs", notes: hero.notes.heart },
  { numeral: "III", label: "Base", sub: "The memory · 3 hrs +", notes: hero.notes.base },
];

export default function ScentNotes() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".note-card").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 140 + i * 70 },
          {
            y: -40 - i * 20,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden px-6 py-40 md:px-12">
      <Reveal className="mx-auto mb-24 max-w-4xl text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Olfactory pyramid</p>
        <h2 className="mt-6 font-display text-5xl md:text-8xl">
          Three acts of <span className="italic text-gold">{hero.name}</span>
        </h2>
      </Reveal>

      <div className="mx-auto grid max-w-6xl gap-6 pb-24 md:grid-cols-3">
        {layers.map((l) => (
          <div
            key={l.label}
            className="note-card flex min-h-[26rem] flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8 backdrop-blur"
          >
            <div>
              <span className="font-display text-6xl text-gold/40">{l.numeral}</span>
              <h3 className="mt-4 text-xs uppercase tracking-[0.4em] text-gold">{l.label} notes</h3>
              <p className="mt-2 text-xs text-bone/40">{l.sub}</p>
            </div>
            <ul className="space-y-2">
              {l.notes.map((n) => (
                <li key={n} className="font-display text-4xl italic text-bone">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
