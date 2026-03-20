"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// Generate complex point cloud sphere that reacts to time
function AdvancedParticleCloud() {
  const ref = useRef<THREE.Points>(null);
  
  // 5000 Particles
  const count = 5000;
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Create a dense core and sparse outer layer
      const r = 2.5 * Math.cbrt(Math.random()); 
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      p[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();
    // Rotate the entire cloud
    ref.current.rotation.y = time * 0.05;
    ref.current.rotation.z = time * 0.02;

    // Pulse effect by scaling the cloud slightly
    const scale = 1 + Math.sin(time) * 0.05;
    ref.current.scale.set(scale, scale, scale);

    // Dynamic wave manipulation of vertices
    const positionsAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const x = positions[idx];
      const y = positions[idx + 1];
      const z = positions[idx + 2];
      
      // Calculate new position based on base position + wave function
      positionsAttr.array[idx + 0] = x + Math.sin(time * 2 + y * 5) * 0.03;
      positionsAttr.array[idx + 1] = y + Math.cos(time * 1.5 + x * 4) * 0.03;
      positionsAttr.array[idx + 2] = z + Math.sin(time * 3 + z * 6) * 0.03;
    }
    positionsAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          args={[positions, 3]}
        />
      </bufferGeometry>
      <PointMaterial 
        transparent 
        color="#D86609" // Orange Token
        size={0.015} 
        sizeAttenuation={true} 
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </points>
  );
}

// Inner Geometric Wireframe abstraction representing "Systems"
function CoreProcessor() {
  const icoRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!icoRef.current) return;
    icoRef.current.rotation.x -= 0.005;
    icoRef.current.rotation.y -= 0.008;
  });

  return (
    <mesh ref={icoRef}>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshBasicMaterial 
        color="#1A6B7C" // Teal Token
        wireframe 
        transparent 
        opacity={0.3} 
      />
    </mesh>
  );
}

// Interactive Camera that follows mouse slightly
function InteractiveCamera() {
  const { camera, mouse } = useThree();
  useFrame(() => {
    // Parallax effect
    camera.position.x += (mouse.x * 2 - camera.position.x) * 0.05;
    camera.position.y += (mouse.y * 2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* 3 CSS Rings (Teal colored) */}
      <div 
        className="absolute border border-c2/30 rounded-full pointer-events-none animate-[spin_20s_linear_infinite]" 
        style={{ width: '620px', height: '620px' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[6px] h-[6px] bg-c2 rounded-full drop-shadow-[0_0_12px_var(--color-c2)]" />
      </div>
      <div 
        className="absolute border border-c2/30 rounded-full pointer-events-none animate-[spin_14s_linear_infinite_reverse]" 
        style={{ width: '480px', height: '480px' }}
      >
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[6px] h-[6px] bg-c2 rounded-full drop-shadow-[0_0_12px_var(--color-c2)]" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <InteractiveCamera />
        <AdvancedParticleCloud />
        <CoreProcessor />
      </Canvas>
    </div>
  );
}
