"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";
import Button from "./Button";

export default function AddToCart({ slug }: { slug: string }) {
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handle = () => {
    add(slug, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-5 rounded-full border border-white/15 px-5 py-3 text-sm">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="text-bone/60 hover:text-gold">
          −
        </button>
        <span className="w-4 text-center">{qty}</span>
        <button onClick={() => setQty((q) => q + 1)} aria-label="Increase" className="text-bone/60 hover:text-gold">
          +
        </button>
      </div>
      <Button onClick={handle}>{added ? "Added ✓" : "Add to cart"}</Button>
    </div>
  );
}
