import { useId } from "react";

/** Lightweight SVG bottle used on cards, the cart and the product page (no WebGL needed). */
export default function BottleArt({
  color = "#c9a45c",
  className,
}: {
  color?: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");

  return (
    <svg viewBox="0 0 120 200" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.95" />
          <stop offset="1" stopColor={color} stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a6a2c" />
          <stop offset="0.5" stopColor="#f0d58f" />
          <stop offset="1" stopColor="#8a6a2c" />
        </linearGradient>
      </defs>
      {/* cap + neck */}
      <rect x="44" y="6" width="32" height="30" rx="4" fill={`url(#${id}-gold)`} />
      <rect x="52" y="36" width="16" height="12" fill={`url(#${id}-gold)`} />
      {/* glass */}
      <rect x="14" y="48" width="92" height="140" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      {/* liquid */}
      <rect x="20" y="86" width="80" height="96" rx="9" fill={`url(#${id}-liq)`} />
      {/* label */}
      <rect x="38" y="112" width="44" height="30" rx="2" fill={`url(#${id}-gold)`} />
      {/* highlight */}
      <rect x="24" y="56" width="5" height="120" rx="2.5" fill="rgba(255,255,255,0.25)" />
    </svg>
  );
}
