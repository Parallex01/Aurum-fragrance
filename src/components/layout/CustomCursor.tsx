"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.1 });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.1 });
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });

    const move = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const hit = (e.target as HTMLElement).closest("a, button, [data-cursor]");
      gsap.to(ring.current, {
        scale: hit ? 2.2 : 1,
        backgroundColor: hit ? "rgba(201,164,92,0.15)" : "rgba(201,164,92,0)",
        duration: 0.3,
      });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-5 -mt-5 hidden h-10 w-10 rounded-full border border-gold/60 md:block"
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-1 -mt-1 hidden h-2 w-2 rounded-full bg-gold md:block"
      />
    </>
  );
}
