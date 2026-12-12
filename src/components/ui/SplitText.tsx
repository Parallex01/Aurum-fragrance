import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
}

/**
 * Splits text into masked characters. Animate them with GSAP via the `.split-char` class:
 * gsap.fromTo(".split-char", { yPercent: 110 }, { yPercent: 0, stagger: 0.05 })
 */
export default function SplitText({ text, className, charClassName }: SplitTextProps) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {word.split("").map((char, c) => (
            <span key={c} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span className={cn("split-char inline-block opacity-0", charClassName)}>{char}</span>
            </span>
          ))}
          {w < text.split(" ").length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
