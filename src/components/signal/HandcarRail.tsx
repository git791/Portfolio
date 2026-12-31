"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HandcarProps {
  progress: number; // 0 to 1 scroll progress
  activeStop: number;
  reducedMotion: boolean;
}

function HandcarMesh({ progress, reducedMotion }: { progress: number; reducedMotion: boolean }) {
  const carRef = useRef<THREE.Group>(null);
  const leverRef = useRef<THREE.Group>(null);
  const wheelAngle = progress * Math.PI * 18;

  useFrame(() => {
    if (leverRef.current && !reducedMotion) {
      leverRef.current.rotation.z = Math.sin(progress * Math.PI * 24) * 0.28;
    }
    if (carRef.current && !reducedMotion) {
      carRef.current.position.y = Math.abs(Math.sin(progress * Math.PI * 24)) * 0.025;
    }
  });

  return (
    <group ref={carRef} rotation={[0.25, -0.55, 0]}>
      {/* Wooden deck */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.9, 0.1, 0.55]} />
        <meshStandardMaterial color="#855400" roughness={0.8} />
      </mesh>
      {/* Teal enamel trim */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[0.92, 0.04, 0.57]} />
        <meshStandardMaterial color="#0E6668" roughness={0.6} />
      </mesh>
      {/* Center A-frame */}
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.14, 0.38, 0.14]} />
        <meshStandardMaterial color="#17242D" roughness={0.75} />
      </mesh>
      {/* Pumping lever */}
      <group ref={leverRef} position={[0, 0.52, 0]}>
        <mesh>
          <boxGeometry args={[0.72, 0.05, 0.06]} />
          <meshStandardMaterial color="#A9321F" roughness={0.65} />
        </mesh>
      </group>
      {/* 4 wheels */}
      {[
        [-0.3, -0.04, 0.28],
        [0.3, -0.04, 0.28],
        [-0.3, -0.04, -0.28],
        [0.3, -0.04, -0.28],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[Math.PI / 2, wheelAngle, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.06, 16]} />
          <meshStandardMaterial color="#17242D" roughness={0.6} metalness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

class HandcarErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function FlatHandcarFallback() {
  return (
    <svg viewBox="0 0 64 48" className="w-12 h-9" aria-hidden="true">
      <rect x="10" y="26" width="44" height="7" rx="2" fill="#855400" />
      <rect x="10" y="23" width="44" height="3" fill="#0E6668" />
      <rect x="29" y="12" width="6" height="12" fill="#17242D" />
      <line x1="16" y1="10" x2="48" y2="14" stroke="#A9321F" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="19" cy="36" r="5" fill="#17242D" />
      <circle cx="45" cy="36" r="5" fill="#17242D" />
    </svg>
  );
}

export function HandcarRail({ progress, activeStop, reducedMotion }: HandcarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  const topPercent = 6 + progress * 86;

  return (
    <div
      className="pointer-events-none hidden lg:block fixed left-3 xl:left-6 z-20 transition-[top] duration-150 ease-out"
      style={{ top: `${topPercent}vh`, transform: "translateY(-50%)" }}
      aria-hidden="true"
      title={`Handcar at stop ${String(activeStop).padStart(2, "0")}`}
    >
      <div className="w-14 h-12 flex items-center justify-center">
        {!mounted ? (
          <FlatHandcarFallback />
        ) : (
          <HandcarErrorBoundary fallback={<FlatHandcarFallback />}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.45, 1.9], fov: 35 }}
              gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            >
              <ambientLight intensity={0.9} color="#FFF8EB" />
              <directionalLight position={[-2, 4, 3]} intensity={1.2} color="#FFF4DC" />
              <HandcarMesh progress={progress} reducedMotion={reducedMotion} />
            </Canvas>
          </HandcarErrorBoundary>
        )}
      </div>
    </div>
  );
}
