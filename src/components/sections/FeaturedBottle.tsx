"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { perfumes } from "@/data/perfumes";
import { easeOutExpo } from "@/lib/animations";

const ScentScene = dynamic(() => import("@/components/three/ScentScene"), { ssr: false });

/**
 * Pinned scroll scene: as you scroll, the bottle spins, the liquid changes colour,
 * the background glow shifts and the scent name swaps.
 */
export default function FeaturedBottle() {
  const root = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const rotation = useRef(0);
  const idxRef = useRef(0);
  const [idx, setIdx] = useState(0);
  const current = perfumes[idx];

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: `+=${perfumes.length * 100}%`,
        pin: true,
        onUpdate: (self) => {
          rotation.current = self.progress * Math.PI * perfumes.length;
          const i = Math.min(perfumes.length - 1, Math.floor(self.progress * perfumes.length));
          if (i !== idxRef.current) {
            idxRef.current = i;
            setIdx(i);
          }
        },
      });
    },
    { scope: root }
  );

  useEffect(() => {
    gsap.to(glow.current, { backgroundColor: current.accent, duration: 1.2, ease: "power2.out" });
  }, [current.accent]);

  return (
    <section ref={root} className="relative h-screen w-full overflow-hidden">
      <div ref={glow} className="absolute inset-0 opacity-20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0a0a0a_85%)]" />

      <p className="absolute left-6 top-28 z-20 text-[10px] uppercase tracking-[0.5em] text-gold md:left-12">
        The Signatures
      </p>

      {/* huge index number */}
      <div className="absolute right-6 top-24 z-0 font-display text-[28vw] leading-none text-white/[0.04] md:right-12">
        0{idx + 1}
      </div>

      <div className="absolute inset-0 z-10">
        <ScentScene color={current.accent} rotation={rotation} />
      </div>

      {/* text */}
      <div className="absolute inset-x-6 bottom-12 z-20 flex flex-col justify-between gap-8 md:inset-x-12 md:flex-row md:items-end">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <h2 className="font-display text-6xl leading-none md:text-9xl" style={{ color: current.accent }}>
              {current.name}
            </h2>
            <p className="mt-4 max-w-sm text-bone/70">{current.tagline}</p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-bone/40">
              {[...current.notes.top, ...current.notes.heart, ...current.notes.base].join(" · ")}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-6 md:flex-col md:items-end">
          <div className="flex gap-2">
            {perfumes.map((p, i) => (
              <span
                key={p.slug}
                className="h-1 w-10 rounded-full transition-colors duration-500"
                style={{ backgroundColor: i === idx ? p.accent : "rgba(255,255,255,0.15)" }}
              />
            ))}
          </div>
          <Link
            href={`/collection/${current.slug}`}
            className="text-xs uppercase tracking-[0.3em] text-bone underline-offset-8 hover:text-gold hover:underline"
          >
            Shop {current.name} →
          </Link>
        </div>
      </div>
    </section>
  );
}
