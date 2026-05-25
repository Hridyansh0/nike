"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Mesh, Group } from "three";

function ShoeModel() {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Sole */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[2.5, 0.3, 1]} />
        <meshStandardMaterial color="#111111" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Midsole */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[2.4, 0.2, 0.9]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Upper shoe body */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.2, 0.5, 0.85]} />
        <meshStandardMaterial color="#ff4500" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Ankle part */}
      <mesh position={[-0.4, 0.5, 0]}>
        <boxGeometry args={[1.2, 0.5, 0.8]} />
        <meshStandardMaterial color="#ff4500" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Toe cap */}
      <mesh position={[1.0, 0.05, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#cc3300" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Swoosh */}
      <mesh position={[0.2, 0.15, 0.44]}>
        <boxGeometry args={[1.5, 0.08, 0.02]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.2, 0.15, -0.44]}>
        <boxGeometry args={[1.5, 0.08, 0.02]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>

      {/* Lace area */}
      <mesh position={[0.2, 0.4, 0]}>
        <boxGeometry args={[1.0, 0.05, 0.3]} />
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </mesh>
    </group>
  );
}

function GlowOrbs() {
  const ref1 = useRef<Mesh>(null);
  const ref2 = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref1.current) {
      ref1.current.position.x = Math.sin(t * 0.7) * 3;
      ref1.current.position.y = Math.cos(t * 0.5) * 2;
    }
    if (ref2.current) {
      ref2.current.position.x = Math.cos(t * 0.6) * 3;
      ref2.current.position.z = Math.sin(t * 0.4) * 2;
    }
  });

  return (
    <>
      <mesh ref={ref1} position={[2, 1, -2]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={5} />
      </mesh>
      <mesh ref={ref2} position={[-2, -1, -1]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#4169E1" emissive="#4169E1" emissiveIntensity={5} />
      </mesh>
    </>
  );
}

export default function RotatingShoe() {
  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#ff6b00" />
          <pointLight position={[-5, 3, 5]} intensity={0.5} color="#4169E1" />
          <spotLight position={[0, 8, 0]} intensity={0.6} angle={0.5} penumbra={1} />
          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <ShoeModel />
          </Float>
          <GlowOrbs />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
