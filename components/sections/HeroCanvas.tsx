"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type * as THREE from "three";

class CanvasErrorBoundary extends Component<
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
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroSvgFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full bg-brand-gradient opacity-25 blur-[70px]" />
      <svg
        viewBox="0 0 360 360"
        className="h-[300px] w-[300px] animate-pulse sm:h-[360px] sm:w-[360px]"
        style={{ animationDuration: "5s" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <path
          d="M180 34 C252 34 316 88 324 162 C332 236 278 314 198 326 C118 338 44 278 36 198 C28 118 108 34 180 34 Z"
          fill="url(#blobGrad)"
          fillOpacity="0.28"
          stroke="url(#blobGrad)"
          strokeWidth="2"
        />
        <circle
          cx="180"
          cy="180"
          r="92"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeDasharray="8 6"
          strokeWidth="1.5"
        />
        <circle cx="180" cy="180" r="46" fill="url(#blobGrad)" fillOpacity="0.5" />
      </svg>
    </div>
  );
}

function DistortedOrb({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.28;
      meshRef.current.rotation.x +=
        (pointer.current.y * 0.45 - meshRef.current.rotation.x) * 0.05;
      meshRef.current.rotation.z +=
        (-pointer.current.x * 0.35 - meshRef.current.rotation.z) * 0.05;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.16;
      wireRef.current.rotation.x = t * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.35} floatIntensity={0.8}>
      <group>
        <mesh ref={meshRef} scale={1.65}>
          <icosahedronGeometry args={[1, 6]} />
          <MeshDistortMaterial
            color="#5B46F6"
            emissive="#1E1B4B"
            emissiveIntensity={0.6}
            roughness={0.18}
            metalness={0.78}
            distort={0.38}
            speed={2.2}
          />
        </mesh>

        <mesh ref={wireRef} scale={2.15}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#06B6D4"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas() {
  const pointer = useRef({ x: 0, y: 0 });
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!webglReady) {
    return <HeroSvgFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroSvgFallback />}>
      <div className="relative h-[420px] w-full lg:h-[520px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-12 rounded-full bg-brand-gradient opacity-20 blur-[90px]"
        />
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#06B6D4" />
          <directionalLight position={[-4, -3, 2]} intensity={1.8} color="#7C3AED" />
          <pointLight position={[0, 3, 3]} intensity={1.5} color="#3B82F6" />
          <DistortedOrb pointer={pointer} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
