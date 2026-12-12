"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitText from "@/components/ui/SplitText";
import MagneticButton from "@/components/ui/MagneticButton";

const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // intro (starts while the preloader curtain lifts)
      const intro = gsap.timeline({ delay: 2.7 });
      intro
        .fromTo(
          ".split-char",
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out", stagger: 0.08 }
        )
        .to(".hero-eyebrow, .hero-copy, .hero-cta, .hero-scroll", {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
        }, "-=0.8");

      // scroll: title drifts + fades, bottle scales away
      gsap.to(".hero-title", {
        yPercent: 30,
        scale: 1.1,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-canvas", {
        yPercent: -12,
        scale: 0.8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative h-screen w-full overflow-hidden">
      {/* giant background wordmark */}
      <div className="hero-title absolute inset-0 z-0 flex flex-col items-center justify-center">
        <p className="hero-eyebrow mb-6 translate-y-4 text-[10px] uppercase tracking-[0.5em] text-gold opacity-0 md:text-xs">
          Eau de Parfum · Maison 2026
        </p>
        <h1 className="font-display text-[26vw] font-light leading-[0.85] tracking-tight text-bone md:text-[22vw]">
          <SplitText text="AURUM" />
        </h1>
      </div>

      {/* 3D bottle sits in front of the wordmark */}
      <div className="hero-canvas absolute inset-0 z-10">
        <Scene />
      </div>

      <div className="hero-copy absolute bottom-12 left-6 z-20 max-w-[16rem] translate-y-4 text-sm leading-relaxed text-bone/70 opacity-0 md:left-12">
        Fragrances that linger long after you leave the room.
      </div>

      <div className="hero-cta absolute bottom-10 right-6 z-20 translate-y-4 opacity-0 md:right-12">
        <MagneticButton href="/collection">Discover</MagneticButton>
      </div>

      <div className="hero-scroll absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 translate-y-4 flex-col items-center gap-2 opacity-0">
        <span className="text-[9px] uppercase tracking-[0.4em] text-bone/50">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
