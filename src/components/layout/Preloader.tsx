"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const progress = { v: 0 };
      const tl = gsap.timeline({ onComplete: () => setDone(true) });

      tl.from(".pl-logo", { autoAlpha: 0, y: 20, letterSpacing: "1.2em", duration: 1.2, ease: "power3.out" })
        .to(
          progress,
          {
            v: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) {
                counter.current.textContent = String(Math.round(progress.v)).padStart(3, "0");
              }
            },
          },
          0
        )
        .to(".pl-line", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
        .to(".pl-content", { autoAlpha: 0, y: -20, duration: 0.5 })
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" });
    },
    { scope: root }
  );

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
    >
      <div className="pl-content flex w-64 flex-col items-center gap-8 md:w-96">
        <h2 className="pl-logo font-display text-5xl tracking-[0.5em] text-gold md:text-6xl">
          AURUM
        </h2>
        <div className="h-px w-full bg-white/10">
          <div className="pl-line h-full origin-left scale-x-0 bg-gold" />
        </div>
        <span ref={counter} className="text-xs tracking-[0.4em] text-bone/60">
          000
        </span>
      </div>
    </div>
  );
}
