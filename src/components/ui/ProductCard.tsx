import Link from "next/link";
import type { Perfume } from "@/types";
import BottleArt from "./BottleArt";
import { cn } from "@/lib/utils";

export default function ProductCard({
  perfume,
  className,
}: {
  perfume: Perfume;
  className?: string;
}) {
  return (
    <Link
      href={`/collection/${perfume.slug}`}
      data-cursor
      className={cn(
        "group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-6 transition-colors duration-500 hover:border-gold/60",
        className
      )}
      style={{
        background: `radial-gradient(circle at 50% 38%, ${perfume.accent}40, transparent 62%), #0f0f0f`,
      }}
    >
      <span className="text-[10px] uppercase tracking-[0.4em] text-bone/50">Eau de Parfum</span>

      <BottleArt
        color={perfume.accent}
        className="mx-auto h-[55%] drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-out group-hover:-translate-y-4 group-hover:scale-105"
      />

      <div>
        <h3 className="font-display text-3xl text-bone">{perfume.name}</h3>
        <p className="mt-1 text-sm text-bone/60">{perfume.tagline}</p>
        <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.3em]">
          <span className="text-gold">${perfume.price}</span>
          <span className="translate-x-[-8px] text-bone opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
