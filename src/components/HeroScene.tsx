"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import type { Mesh, Group } from "three";

function AnimatedSphere({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[1, 1]} />
      <MeshDistortMaterial color={color} speed={2} distort={0.4} roughness={0.2} metalness={0.8} />
    </mesh>
  );
}

function FloatingRing({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[1.2, 0.1, 16, 64]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
    </mesh>
  );
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function Particles() {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const particles = useMemo(
    () =>
      Array.from({ length: 50 }, (_v, idx) => ({
        position: [
          (seededRandom(idx * 3 + 1) - 0.5) * 20,
          (seededRandom(idx * 3 + 2) - 0.5) * 10,
          (seededRandom(idx * 3 + 3) - 0.5) * 10,
        ] as [number, number, number],
        scale: seededRandom(idx * 3 + 4) * 0.05 + 0.02,
      })),
    []
  );

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.scale, 8, 8]} />
          <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={2} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ff6b00" />
      <pointLight position={[-10, -5, 5]} intensity={0.5} color="#4169E1" />
      <spotLight position={[0, 10, 0]} intensity={0.8} angle={0.5} penumbra={1} color="#ffffff" />

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <AnimatedSphere position={[-3, 1, -2]} color="#ff6b00" speed={1.2} />
      </Float>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
        <AnimatedSphere position={[4, -1, -3]} color="#4169E1" speed={0.8} />
      </Float>
      <Float speed={1} rotationIntensity={0.4} floatIntensity={0.6}>
        <AnimatedSphere position={[0, 2, -4]} color="#ff3b00" speed={1.5} />
      </Float>

      <FloatingRing position={[-2, -1, -1]} color="#ff6b00" />
      <FloatingRing position={[3, 2, -2]} color="#4169E1" />

      <Particles />
      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
