"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface BottleProps {
  /** colour of the liquid — lerps smoothly when it changes */
  liquidColor?: string;
  /** when provided, the bottle's Y rotation follows this value (scroll-driven) instead of the mouse */
  rotationRef?: React.RefObject<number>;
}

/** Procedural perfume bottle — swap for a .glb later via useGLTF("/models/bottle.glb"). */
export default function Bottle({ liquidColor = "#c9742b", rotationRef }: BottleProps) {
  const group = useRef<THREE.Group>(null);
  const liquid = useRef<THREE.MeshStandardMaterial>(null);
  const target = useMemo(() => new THREE.Color(liquidColor), [liquidColor]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;

    if (rotationRef) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, rotationRef.current, 4, dt);
    } else {
      g.rotation.y = state.clock.elapsedTime * 0.35 + state.pointer.x * 0.6;
    }
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.25, 4, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, state.pointer.x * 0.08, 4, dt);

    if (liquid.current) {
      liquid.current.color.lerp(target, 0.06);
      liquid.current.emissive.copy(liquid.current.color).multiplyScalar(0.4);
    }
  });

  return (
    <group ref={group}>
      {/* glass body */}
      <RoundedBox args={[1.6, 2.2, 0.9]} radius={0.14} smoothness={6}>
        <meshPhysicalMaterial
          color="#fff6e6"
          transmission={1}
          thickness={1.4}
          roughness={0.04}
          ior={1.5}
          clearcoat={1}
          attenuationColor="#c9a45c"
          attenuationDistance={2.5}
        />
      </RoundedBox>

      {/* liquid */}
      <RoundedBox args={[1.38, 1.55, 0.68]} radius={0.1} smoothness={4} position={[0, -0.28, 0]}>
        <meshStandardMaterial ref={liquid} color="#c9742b" emissive="#7a3a0c" emissiveIntensity={0.6} roughness={0.2} metalness={0.1} />
      </RoundedBox>

      {/* gold label */}
      <mesh position={[0, -0.2, 0.455]}>
        <planeGeometry args={[0.85, 0.55]} />
        <meshStandardMaterial color="#c9a45c" metalness={1} roughness={0.25} />
      </mesh>

      {/* neck */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.24, 0.3, 0.3, 32]} />
        <meshStandardMaterial color="#c9a45c" metalness={1} roughness={0.2} />
      </mesh>

      {/* cap */}
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.62, 48]} />
        <meshStandardMaterial color="#d8b56e" metalness={1} roughness={0.12} />
      </mesh>
    </group>
  );
}
