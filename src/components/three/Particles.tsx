"use client";

import { Sparkles } from "@react-three/drei";

export default function Particles() {
  return (
    <>
      <Sparkles count={90} scale={[9, 6, 4]} size={3} speed={0.35} color="#c9a45c" opacity={0.9} />
      <Sparkles count={40} scale={[5, 4, 3]} size={6} speed={0.2} color="#fff1cf" opacity={0.5} />
    </>
  );
}
