"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { easeOutExpo } from "@/lib/animations";

// PLACEHOLDER COPY — replace with real, attributable customer reviews before launch.
const quotes = [
  { text: "It lingers like a secret. Strangers ask what I'm wearing by the end of the night.", who: "Placeholder Customer A" },
  { text: "Warm, smoky, impossibly smooth. The first scent that actually feels like me.", who: "Placeholder Customer B" },
  { text: "Still there at midnight. Still beautiful at breakfast.", who: "Placeholder Customer C" },
];

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-32 text-center md:px-12">
      <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Kind words</p>

      <div className="relative mt-12 flex min-h-[14rem] max-w-4xl items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          >
            <p className="font-display text-3xl italic leading-snug md:text-6xl">“{quotes[i].text}”</p>
            <footer className="mt-8 text-xs uppercase tracking-[0.35em] text-bone/50">— {quotes[i].who}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex gap-3">
        {quotes.map((_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Show review ${n + 1}`}
            className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-12 bg-gold" : "w-6 bg-white/20"}`}
          />
        ))}
      </div>
    </section>
  );
}
