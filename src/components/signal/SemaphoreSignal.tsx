"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SemaphoreProps {
  cleared: boolean;
  reducedMotion: boolean;
}

function SemaphoreMesh({ cleared, reducedMotion }: SemaphoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);
  const targetAngle = cleared ? -Math.PI / 4 : 0; // 0 = horizontal (stop), -45deg = clear

  useFrame((state) => {
    if (armRef.current) {
      if (reducedMotion) {
        armRef.current.rotation.z = targetAngle;
      } else {
        armRef.current.rotation.z = THREE.MathUtils.lerp(
          armRef.current.rotation.z,
          targetAngle,
          0.12
        );
      }
    }
    if (groupRef.current && !reducedMotion) {
      // Tilt slightly toward pointer
      const targetY = state.pointer.x * 0.14;
      const targetX = -state.pointer.y * 0.06;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Base plinth */}
      <mesh position={[0, -1.15, 0]}>
        <boxGeometry args={[0.7, 0.24, 0.7]} />
        <meshStandardMaterial color="#4F5B60" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Painted iron post */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.075, 0.095, 2.4, 16]} />
        <meshStandardMaterial color="#17242D" roughness={0.7} metalness={0.15} />
      </mesh>

      {/* Finial cap */}
      <mesh position={[0, 1.36, 0]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#855400" roughness={0.5} metalness={0.35} />
      </mesh>

      {/* Signal lamp housing */}
      <mesh position={[0.12, 0.92, 0]}>
        <boxGeometry args={[0.24, 0.24, 0.24]} />
        <meshStandardMaterial color="#17242D" roughness={0.75} />
      </mesh>

      {/* Signal lamp lens (amber/stop -> green clear) */}
      <mesh position={[0.12, 0.92, 0.13]}>
        <circleGeometry args={[0.08, 20]} />
        <meshBasicMaterial color={cleared ? "#1F6B43" : "#E9A21B"} />
      </mesh>

      {/* Pivoting semaphore arm */}
      <group ref={armRef} position={[0, 1.05, 0.09]}>
        {/* Pivot hub */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.08, 16]} />
          <meshStandardMaterial color="#855400" roughness={0.45} metalness={0.4} />
        </mesh>
        {/* Main painted arm (red-white railway blade) */}
        <mesh position={[0.55, 0, 0]}>
          <boxGeometry args={[1.05, 0.18, 0.04]} />
          <meshStandardMaterial color="#A9321F" roughness={0.65} />
        </mesh>
        {/* Cream stripe near tip */}
        <mesh position={[0.82, 0, 0.005]}>
          <boxGeometry args={[0.18, 0.182, 0.042]} />
          <meshStandardMaterial color="#FBF9F3" roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
}

class WebGLErrorBoundary extends Component<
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

function FlatSemaphoreFallback({ cleared }: { cleared: boolean }) {
  return (
    <svg
      viewBox="0 0 140 200"
      className="w-full h-full"
      role="img"
      aria-label={cleared ? "Semaphore signal in clear position" : "Semaphore signal at stop"}
    >
      <rect x="42" y="172" width="40" height="14" rx="2" fill="#4F5B60" />
      <rect x="57" y="24" width="10" height="150" fill="#17242D" />
      <circle cx="62" cy="20" r="7" fill="#855400" />
      <rect x="65" y="42" width="16" height="16" rx="2" fill="#17242D" />
      <circle cx="73" cy="50" r="5" fill={cleared ? "#1F6B43" : "#E9A21B"} />
      <g
        style={{
          transformOrigin: "62px 38px",
          transform: cleared ? "rotate(-42deg)" : "rotate(0deg)",
          transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <rect x="62" y="31" width="66" height="13" rx="2" fill="#A9321F" />
        <rect x="106" y="31" width="11" height="13" fill="#FBF9F3" />
        <circle cx="62" cy="38" r="6" fill="#855400" />
      </g>
    </svg>
  );
}

export function SemaphoreSignal({ cleared, reducedMotion }: SemaphoreProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load 3D after the page is readable
    const id = window.setTimeout(() => setMounted(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  const fallback = <FlatSemaphoreFallback cleared={cleared} />;

  return (
    <div className="w-28 h-44 sm:w-36 sm:h-52 relative select-none" aria-hidden="true">
      {!mounted ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0.35, 0.45, 3.3], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          >
            <ambientLight intensity={0.85} color="#FFF8EB" />
            <directionalLight position={[-3, 5, 4]} intensity={1.35} color="#FFF4DC" />
            <SemaphoreMesh cleared={cleared} reducedMotion={reducedMotion} />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
