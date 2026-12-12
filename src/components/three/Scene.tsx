"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import Bottle from "./Bottle";
import Particles from "./Particles";

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.5], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <spotLight position={[4, 6, 5]} angle={0.4} penumbra={1} intensity={60} color="#ffe2b0" />
      <pointLight position={[-5, -2, 3]} intensity={25} color="#c9532b" />

      {/* local lightformers — no external HDR download needed */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[-4, 2, 3]} scale={[6, 3, 1]} color="#ffd9a0" />
        <Lightformer form="rect" intensity={3} position={[4, -1, 3]} scale={[4, 6, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[0, 4, -3]} scale={4} color="#c9a45c" />
      </Environment>

      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={1.2}>
        <Bottle />
      </Float>
      <Particles />
    </Canvas>
  );
}
