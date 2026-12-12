"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const statement =
  "We do not make perfume. We bottle memory — the warmth of amber at dusk, the hush of rain on dry earth, the moment someone turns around and wonders who just walked in.";

export default function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".word",
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=150%",
            scrub: true,
            pin: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="flex min-h-screen items-center justify-center px-6 md:px-24">
      <p className="max-w-5xl font-display text-3xl leading-snug text-bone md:text-6xl">
        {statement.split(" ").map((w, i) => (
          <span key={i} className="word inline-block pr-[0.3em]">
            {w}
          </span>
        ))}
      </p>
    </section>
  );
}
