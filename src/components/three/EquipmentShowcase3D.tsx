"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

type ModelVariant = "plate" | "kettlebell";

function CalibratedPlate() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.24;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      0.15 + state.pointer.y * 0.16,
      Math.min(1, delta * 3.2)
    );
  });

  return (
    <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.1}>
      <group ref={ref} rotation={[0.15, 0.4, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.55, 1.55, 0.24, 64]} />
          <meshStandardMaterial
            color="#111317"
            metalness={0.86}
            roughness={0.32}
          />
        </mesh>

        <mesh>
          <torusGeometry args={[1.52, 0.075, 20, 64]} />
          <meshStandardMaterial
            color="#181B20"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {[0.125, -0.125].map((z, i) => (
          <mesh key={i} position={[0, 0, z]}>
            <torusGeometry args={[1.18, 0.02, 16, 64]} />
            <meshStandardMaterial
              color="#B8FF2E"
              emissive="#B8FF2E"
              emissiveIntensity={0.9}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        ))}

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.52, 0.52, 0.28, 48]} />
          <meshStandardMaterial
            color="#8c919c"
            metalness={0.96}
            roughness={0.16}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.31, 32]} />
          <meshStandardMaterial color="#080A0C" metalness={0.5} roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function CompetitionKettlebell() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.24;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      0.08 + state.pointer.y * 0.14,
      Math.min(1, delta * 3.2)
    );
  });

  return (
    <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.1}>
      <group ref={ref} position={[0, -0.22, 0]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[1.08, 48, 48]} />
          <meshStandardMaterial
            color="#111317"
            metalness={0.8}
            roughness={0.36}
          />
        </mesh>

        <mesh position={[0, -0.92, 0]}>
          <cylinderGeometry args={[0.68, 0.72, 0.18, 40]} />
          <meshStandardMaterial
            color="#181B20"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>

        <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.06, 0.022, 16, 64]} />
          <meshStandardMaterial
            color="#B8FF2E"
            emissive="#B8FF2E"
            emissiveIntensity={0.9}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 1.08, 0]}>
          <torusGeometry args={[0.64, 0.13, 24, 48, Math.PI]} />
          <meshStandardMaterial
            color="#848994"
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function EquipmentShowcase3D() {
  const [variant, setVariant] = useState<ModelVariant>("plate");

  return (
    <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl overflow-hidden bg-[#080A0C] border border-[rgba(184,255,46,0.20)]">
      <div className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none" />

      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-full bg-[#111317]/85 border border-[rgba(184,255,46,0.20)] text-[10px] font-medium tracking-[0.16em] uppercase text-[#9DA39A]">
          3D View · Drag
        </span>

        <div className="flex items-center gap-1 p-1 rounded-full bg-[#111317]/90 border border-[rgba(184,255,46,0.20)]">
          <button
            type="button"
            onClick={() => setVariant("plate")}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              variant === "plate"
                ? "bg-[#B8FF2E] text-[#080A0C]"
                : "text-[#9DA39A] hover:text-[#F5F7F2]"
            }`}
          >
            Plate
          </button>
          <button
            type="button"
            onClick={() => setVariant("kettlebell")}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              variant === "kettlebell"
                ? "bg-[#B8FF2E] text-[#080A0C]"
                : "text-[#9DA39A] hover:text-[#F5F7F2]"
            }`}
          >
            Kettlebell
          </button>
        </div>
      </div>

      <div className="w-full h-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.3, 4.4], fov: 39 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 5, 4]} intensity={2.1} color="#F5F7F2" />
          <pointLight position={[-3, 2, 3]} intensity={11} color="#B8FF2E" />
          <pointLight position={[3, -2, -2]} intensity={6} color="#94a3b8" />

          {variant === "plate" ? (
            <CalibratedPlate />
          ) : (
            <CompetitionKettlebell />
          )}

          <Environment preset="studio" environmentIntensity={0.5} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
          />
        </Canvas>
      </div>
    </div>
  );
}
