"use client";

import { useState } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";

export default function CTA() {
  const [done, setDone] = useState(false);

  return (
    <section className="relative overflow-hidden px-6 py-48 text-center md:px-12">
      {/* drifting smoke-like blobs */}
      <div className="animate-blob pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold/20 blur-[120px]" />
      <div className="animate-blob pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#c9532b]/20 blur-[140px] [animation-delay:-6s]" />

      <Reveal className="relative z-10">
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Join the house</p>
        <h2 className="mx-auto mt-6 max-w-5xl font-display text-6xl leading-none md:text-[9vw]">
          Wear the <span className="italic text-gold">unforgettable.</span>
        </h2>

        <div className="mt-14 flex flex-col items-center gap-10">
          <MagneticButton href="/collection">Shop the collection</MagneticButton>

          {done ? (
            <p className="font-display text-3xl italic text-gold">Welcome to the house ✦</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true); // TODO: connect to your email provider
              }}
              className="flex w-full max-w-md items-center gap-3 border-b border-white/20 pb-3 focus-within:border-gold"
            >
              <input
                required
                type="email"
                placeholder="Your email for early releases"
                className="w-full bg-transparent text-sm text-bone placeholder:text-bone/30 focus:outline-none"
              />
              <button className="text-xs uppercase tracking-[0.3em] text-gold">Join →</button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
