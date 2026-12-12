const words = ["Oud", "Saffron", "Amber", "Jasmine", "Musk", "Vetiver", "Rose", "Vanilla"];

export default function Marquee() {
  const row = [...words, ...words];

  return (
    <section className="overflow-hidden border-y border-gold/20 py-8">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
        {[...row, ...row].map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-5xl italic text-bone/80 md:text-7xl"
          >
            {w}
            <span className="text-2xl text-gold">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
