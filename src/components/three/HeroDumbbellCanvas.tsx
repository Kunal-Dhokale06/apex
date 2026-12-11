"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface DumbbellModelProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

function PrecisionDumbbell({ scrollProgress, reducedMotion }: DumbbellModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const gripRings = useMemo(() => {
    const rings: number[] = [];
    for (let i = -8; i <= 8; i++) {
      rings.push(i * 0.085);
    }
    return rings;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    const targetRotY =
      (reducedMotion ? 0.42 : state.clock.elapsedTime * 0.18) +
      pointerX * 0.38 +
      scrollProgress * 1.1;
    const targetRotX = 0.22 - pointerY * 0.24 + scrollProgress * 0.5;
    const targetRotZ = -0.28 + pointerX * 0.08;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 2.8)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 2.8)
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotZ,
      Math.min(1, delta * 2.8)
    );

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z += delta * 0.14;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.1;
    }
  });

  const sides = [-1, 1] as const;

  return (
    <group>
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.3}
      >
        <group ref={groupRef} scale={1.06}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.13, 2.35, 32]} />
            <meshStandardMaterial
              color="#7a7e86"
              metalness={0.94}
              roughness={0.22}
            />
          </mesh>

          {gripRings.map((xPos, idx) => (
            <mesh
              key={idx}
              position={[xPos, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.141, 0.141, 0.034, 24]} />
              <meshStandardMaterial
                color="#181B20"
                metalness={0.85}
                roughness={0.45}
              />
            </mesh>
          ))}

          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.145, 0.145, 0.055, 32]} />
            <meshStandardMaterial
              color="#B8FF2E"
              emissive="#B8FF2E"
              emissiveIntensity={0.85}
              metalness={0.75}
              roughness={0.22}
            />
          </mesh>

          {sides.map((side) => (
            <group key={side} position={[side * 1.15, 0, 0]}>
              <mesh
                position={[-side * 0.14, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.24, 0.2, 0.14, 24]} />
                <meshStandardMaterial
                  color="#242830"
                  metalness={0.92}
                  roughness={0.24}
                />
              </mesh>

              <mesh
                position={[side * 0.06, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
                receiveShadow
              >
                <cylinderGeometry args={[0.88, 0.92, 0.28, 12]} />
                <meshStandardMaterial
                  color="#111317"
                  metalness={0.82}
                  roughness={0.32}
                />
              </mesh>

              <mesh
                position={[side * 0.21, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <torusGeometry args={[0.76, 0.018, 16, 48]} />
                <meshStandardMaterial
                  color="#B8FF2E"
                  emissive="#B8FF2E"
                  emissiveIntensity={1.1}
                  metalness={0.7}
                  roughness={0.2}
                />
              </mesh>

              <mesh
                position={[side * 0.36, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
                receiveShadow
              >
                <cylinderGeometry args={[0.78, 0.85, 0.26, 12]} />
                <meshStandardMaterial
                  color="#181B20"
                  metalness={0.84}
                  roughness={0.28}
                />
              </mesh>

              <mesh
                position={[side * 0.51, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.42, 0.54, 0.1, 24]} />
                <meshStandardMaterial
                  color="#545862"
                  metalness={0.95}
                  roughness={0.2}
                />
              </mesh>

              <mesh
                position={[side * 0.565, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.16, 0.16, 0.03, 24]} />
                <meshStandardMaterial
                  color="#B8FF2E"
                  emissive="#B8FF2E"
                  emissiveIntensity={0.9}
                  metalness={0.75}
                  roughness={0.2}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.32, 0.005, 12, 96]} />
        <meshStandardMaterial
          color="#B8FF2E"
          metalness={0.9}
          roughness={0.3}
          transparent
          opacity={0.32}
        />
      </mesh>
    </group>
  );
}

export default function HeroDumbbellCanvas() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const handleScroll = () => {
      const y = window.scrollY;
      const max = Math.max(window.innerHeight, 700);
      setScrollProgress(Math.min(1, y / max));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className="relative w-full h-full select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D APEX competition dumbbell"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.35, 5.5], fov: 37 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#F5F7F2" />
        <directionalLight position={[-5, -2, 3]} intensity={0.9} color="#94a3b8" />
        <pointLight
          position={[2.5, 1.5, 3]}
          intensity={10}
          distance={12}
          color="#B8FF2E"
        />

        <PrecisionDumbbell
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />

        <Environment preset="studio" environmentIntensity={0.5} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.65}
        />
      </Canvas>
    </div>
  );
}
