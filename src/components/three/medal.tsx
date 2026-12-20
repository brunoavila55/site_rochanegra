"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, useTexture } from "@react-three/drei";
import { type Group, SRGBColorSpace } from "three";
import { useRef, useEffect } from "react";
import { loja } from "@/content/loja";

function OfficialSeal({ ready }: { ready: () => void }) {
  const scale = useThree((state) => state.size.width / 224);
  const model = useRef<Group>(null);
  const face = useTexture(loja.logo, (t) => {
    t.colorSpace = SRGBColorSpace;
  });
  useEffect(ready, [ready]);
  useFrame(({ clock }) => {
    if (model.current)
      model.current.rotation.y = 0.09 * Math.sin(clock.elapsedTime * 0.62);
  });
  return (
    <Float
      speed={1.45}
      rotationIntensity={0.08}
      floatIntensity={1.5}
      floatingRange={[-2, 2]}
    >
      <group ref={model} scale={scale}>
        {/* Keep the metal edge behind the opaque center, leaving the fine outer rays transparent. */}
        <mesh position={[0, 0, -3.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[72, 72, 6, 96]} />
          <meshStandardMaterial
            color="#c9a45c"
            metalness={0.52}
            roughness={0.32}
          />
        </mesh>
        <mesh>
          <planeGeometry args={[200, 200]} />
          <meshBasicMaterial transparent map={face} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}
export default function Medal({
  active,
  ready,
}: {
  active: boolean;
  ready: () => void;
}) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 300], zoom: 1, near: 0.1, far: 600 }}
      dpr={2}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      resize={{ debounce: 50 }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[-100, 220, 150]} intensity={3} />
      <OfficialSeal ready={ready} />
    </Canvas>
  );
}
