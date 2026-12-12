import Link from "next/link";
import { notFound } from "next/navigation";
import { perfumes } from "@/data/perfumes";
import BottleArt from "@/components/ui/BottleArt";
import AddToCart from "@/components/ui/AddToCart";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return perfumes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = perfumes.find((x) => x.slug === slug);
  return { title: p ? `${p.name} — AURUM` : "AURUM" };
}

export default async function PerfumePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const perfume = perfumes.find((p) => p.slug === slug);
  if (!perfume) notFound();

  const others = perfumes.filter((p) => p.slug !== slug).slice(0, 3);
  const layers = [
    ["Top", perfume.notes.top],
    ["Heart", perfume.notes.heart],
    ["Base", perfume.notes.base],
  ] as const;

  return (
    <main className="px-6 pb-32 pt-32 md:px-12">
      <Link href="/collection" className="text-xs uppercase tracking-[0.3em] text-bone/50 hover:text-gold">
        ← Collection
      </Link>

      <div className="mt-10 grid items-center gap-16 md:grid-cols-2">
        <div
          className="relative flex aspect-square items-center justify-center rounded-3xl border border-white/10"
          style={{ background: `radial-gradient(circle at 50% 45%, ${perfume.accent}55, transparent 65%), #0f0f0f` }}
        >
          <BottleArt color={perfume.accent} className="animate-float h-[70%] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]" />
        </div>

        <div>
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Eau de Parfum · 100 ml</p>
            <h1 className="mt-4 font-display text-6xl md:text-8xl" style={{ color: perfume.accent }}>
              {perfume.name}
            </h1>
            <p className="mt-6 max-w-md text-lg text-bone/70">{perfume.tagline}</p>
            <p className="mt-8 font-display text-4xl text-bone">${perfume.price}</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 space-y-5 border-y border-white/10 py-8">
            {layers.map(([label, notes]) => (
              <div key={label} className="flex gap-6">
                <span className="w-16 text-[10px] uppercase tracking-[0.35em] text-gold">{label}</span>
                <span className="text-bone/80">{notes.join(" · ")}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.3} className="mt-10">
            <AddToCart slug={perfume.slug} />
          </Reveal>
        </div>
      </div>

      <section className="mt-40">
        <h2 className="font-display text-4xl md:text-6xl">You may also wear</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <ProductCard key={p.slug} perfume={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
