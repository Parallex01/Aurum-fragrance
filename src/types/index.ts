export interface Perfume {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  accent: string;
  notes: { top: string[]; heart: string[]; base: string[] };
}
