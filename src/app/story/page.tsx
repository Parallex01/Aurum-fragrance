import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export const metadata = { title: "Our Story — AURUM" };

const chapters = [
  { year: "2014", title: "The first blend", text: "A single perfumer, a borrowed atelier and a jar of aged oud. The first batch sold out in a weekend." },
  { year: "2018", title: "Sourcing the world", text: "We began working directly with growers across four continents, paying for harvests rather than haggling for them." },
  { year: "2022", title: "Slow by design", text: "Every bottle is macerated for weeks, filtered by hand and numbered. We will never rush a fragrance." },
  { year: "2026", title: "Today", text: "A small house with a long memory — still one table, still one nose, still no shortcuts." },
];

export default function StoryPage() {
  return (
    <main className="px-6 pb-32 pt-40 md:px-12">
      <Reveal>
        <p className="text-[10px] uppercase tracking-[0.5em] text-gold">Our story</p>
        <h1 className="mt-6 max-w-5xl font-display text-6xl leading-none md:text-9xl">
          Perfume is <span className="italic text-gold">memory</span> made visible.
        </h1>
      </Reveal>

      <div className="mt-32 space-y-24">
        {chapters.map((c) => (
          <Reveal key={c.year} className="grid gap-6 border-t border-white/10 pt-10 md:grid-cols-[12rem_1fr_1fr]">
            <span className="font-display text-5xl text-gold">{c.year}</span>
            <h2 className="font-display text-4xl md:text-5xl">{c.title}</h2>
            <p className="max-w-md leading-relaxed text-bone/60">{c.text}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-32 text-center">
        <Link href="/collection" className="text-xs uppercase tracking-[0.3em] text-gold underline-offset-8 hover:underline">
          Explore the collection →
        </Link>
      </div>
    </main>
  );
}
