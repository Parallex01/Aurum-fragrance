import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-[10px] uppercase tracking-[0.5em] text-gold">404</p>
      <h1 className="font-display text-6xl italic md:text-8xl">This scent has evaporated.</h1>
      <Link href="/" className="text-xs uppercase tracking-[0.3em] text-bone/60 hover:text-gold">
        ← Back home
      </Link>
    </main>
  );
}
