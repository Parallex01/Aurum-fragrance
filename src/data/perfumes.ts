import type { Perfume } from "@/types";

export const perfumes: Perfume[] = [
  {
    slug: "noir-ember",
    name: "Noir Ember",
    tagline: "Smoke, leather and a spark of saffron.",
    price: 185,
    accent: "#c9532b",
    notes: { top: ["Saffron", "Black Pepper"], heart: ["Leather", "Smoked Rose"], base: ["Oud", "Amber"] },
  },
  {
    slug: "aurum-oud",
    name: "Aurum Oud",
    tagline: "Liquid gold poured over ancient wood.",
    price: 240,
    accent: "#c9a45c",
    notes: { top: ["Bergamot", "Cardamom"], heart: ["Oud", "Jasmine"], base: ["Sandalwood", "Vanilla"] },
  },
  {
    slug: "velvet-moon",
    name: "Velvet Moon",
    tagline: "Midnight florals that glow in the dark.",
    price: 165,
    accent: "#7a5cc9",
    notes: { top: ["Pear", "Pink Pepper"], heart: ["Night Jasmine", "Iris"], base: ["Musk", "Tonka"] },
  },
  {
    slug: "solar-bloom",
    name: "Solar Bloom",
    tagline: "Citrus, neroli and endless summer.",
    price: 150,
    accent: "#e8b43a",
    notes: { top: ["Mandarin", "Lemon Zest"], heart: ["Neroli", "Orange Blossom"], base: ["White Musk", "Cedar"] },
  },
];
