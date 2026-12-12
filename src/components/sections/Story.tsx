"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Reveal from "@/components/ui/Reveal";

const stats = [
  { value: 12, suffix: "", label: "Years of craft" },
  { value: 38, suffix: "", label: "Rare ingredients" },
  { value: 4, suffix: "", label: "Continents sourced" },
  { value: 1200, suffix: "+", label: "Bottles per batch, hand-poured" },
];

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const suffix = el.dataset.suffix ?? "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString() + suffix;
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative px-6 py-40 md:px-12">
      <div className="grid gap-20 md:grid-cols-2">
        <div className="md:sticky md:top-32 md:self-start">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Our story</p>
            <h2 className="mt-6 font-display text-5xl leading-tight md:text-7xl">
              Born in a small atelier. Worn on <span className="italic text-gold">every continent.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md leading-relaxed text-bone/60">
              Maison Aurum began with one perfumer, a handful of rare resins, and a stubborn belief that a
              fragrance should feel like a memory you haven&apos;t made yet. Every blend still starts the same way —
              slowly, by hand, and without shortcuts.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
          {stats.map((s) => (
            <div key={s.label} className="flex aspect-square flex-col justify-between bg-ink p-8">
              <span
                className="stat-num font-display text-6xl text-gold md:text-8xl"
                data-value={s.value}
                data-suffix={s.suffix}
              >
                0
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-bone/50">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
