"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { perfumes } from "@/data/perfumes";
import ProductCard from "@/components/ui/ProductCard";

/** Desktop: pinned section with a horizontal scroll gallery. Mobile: native swipe + snap. */
export default function Collection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const el = track.current;
        if (!el) return;
        gsap.to(el, {
          x: () => -(el.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${el.scrollWidth}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden py-24 md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <div className="mb-10 flex items-end justify-between px-6 md:px-12">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Collection</p>
          <h2 className="mt-4 font-display text-5xl md:text-7xl">Four ways to be remembered</h2>
        </div>
        <Link href="/collection" className="hidden text-xs uppercase tracking-[0.3em] text-bone/60 hover:text-gold md:block">
          View all →
        </Link>
      </div>

      <div
        ref={track}
        className="no-scrollbar flex snap-x gap-6 overflow-x-auto px-6 md:w-max md:snap-none md:overflow-visible md:px-12"
      >
        {perfumes.map((p) => (
          <ProductCard key={p.slug} perfume={p} className="w-[75vw] shrink-0 snap-center md:w-[26vw] md:max-w-[26rem]" />
        ))}
      </div>
    </section>
  );
}
