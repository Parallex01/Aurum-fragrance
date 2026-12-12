"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { perfumes } from "@/data/perfumes";
import BottleArt from "@/components/ui/BottleArt";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const { items, setQty, remove, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  const [ordered, setOrdered] = useState(false);

  useEffect(() => setMounted(true), []);

  const lines = items
    .map((i) => ({ ...i, perfume: perfumes.find((p) => p.slug === i.slug) }))
    .filter((l): l is typeof l & { perfume: NonNullable<typeof l.perfume> } => Boolean(l.perfume));
  const total = lines.reduce((sum, l) => sum + l.perfume.price * l.qty, 0);

  if (!mounted) return <main className="min-h-screen" />;

  return (
    <main className="min-h-screen px-6 pb-32 pt-40 md:px-12">
      <h1 className="font-display text-6xl md:text-8xl">Your cart</h1>

      {ordered ? (
        <div className="mt-20">
          <p className="font-display text-4xl italic text-gold">Thank you — this is a demo checkout ✦</p>
          <Link href="/collection" className="mt-8 inline-block text-xs uppercase tracking-[0.3em] text-bone/60 hover:text-gold">
            Keep exploring →
          </Link>
        </div>
      ) : lines.length === 0 ? (
        <div className="mt-20">
          <p className="text-bone/60">Nothing here yet.</p>
          <Link href="/collection" className="mt-6 inline-block text-xs uppercase tracking-[0.3em] text-gold hover:underline">
            Browse the collection →
          </Link>
        </div>
      ) : (
        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_22rem]">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {lines.map((l) => (
              <li key={l.slug} className="flex items-center gap-6 py-6">
                <div
                  className="flex h-28 w-24 shrink-0 items-center justify-center rounded-xl border border-white/10"
                  style={{ background: `radial-gradient(circle, ${l.perfume.accent}40, transparent 70%), #0f0f0f` }}
                >
                  <BottleArt color={l.perfume.accent} className="h-20" />
                </div>
                <div className="flex-1">
                  <Link href={`/collection/${l.slug}`} className="font-display text-3xl hover:text-gold">
                    {l.perfume.name}
                  </Link>
                  <p className="text-sm text-bone/50">${l.perfume.price} · 100 ml</p>
                  <button onClick={() => remove(l.slug)} className="mt-2 text-[10px] uppercase tracking-[0.3em] text-bone/40 hover:text-gold">
                    Remove
                  </button>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <button onClick={() => setQty(l.slug, l.qty - 1)} aria-label="Decrease" className="text-bone/60 hover:text-gold">−</button>
                  <span>{l.qty}</span>
                  <button onClick={() => setQty(l.slug, l.qty + 1)} aria-label="Increase" className="text-bone/60 hover:text-gold">+</button>
                </div>
                <span className="w-20 text-right font-display text-2xl">${l.perfume.price * l.qty}</span>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-3xl border border-white/10 p-8">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Summary</p>
            <div className="mt-6 flex justify-between text-bone/70">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>
            <div className="mt-2 flex justify-between text-bone/70">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="mt-6 flex justify-between border-t border-white/10 pt-6 font-display text-3xl">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <Button
              className="mt-8 w-full"
              onClick={() => {
                clear();
                setOrdered(true);
              }}
            >
              Checkout
            </Button>
          </aside>
        </div>
      )}
    </main>
  );
}
