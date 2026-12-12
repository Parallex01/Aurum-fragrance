import { perfumes } from "@/data/perfumes";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";

export const metadata = { title: "Collection — AURUM" };

export default function CollectionPage() {
  return (
    <main className="px-6 pb-32 pt-40 md:px-12">
      <Reveal>
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">The Collection</p>
        <h1 className="mt-6 font-display text-6xl md:text-9xl">All fragrances</h1>
      </Reveal>

      <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {perfumes.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.1}>
            <ProductCard perfume={p} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
