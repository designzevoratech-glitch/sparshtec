"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Box, Cylinder, Sphere, Torus, Line, Detailed, useGLTF, Center } from "@react-three/drei";
import { useEffect, useRef, useState, useMemo } from "react";
import * as THREE from "three";
import gsap from "gsap";

/* 
  Fallback Geometry Components 
  Since no .glb files were provided, we generate procedural machinery parts
*/

function Step0Model({ active, scrollProgress }: { active: boolean, scrollProgress: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/quantum_controller.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useEffect(() => {
    clonedScene.traverse((child: any) => {
      if (child.isMesh) {
        child.material = child.material.clone();
        child.material.transparent = true;
        child.material.needsUpdate = true;
        gsap.to(child.material, { opacity: active ? 1 : 0, duration: 0.8, overwrite: "auto" });
      }
    });

    // We removed the time-based cinematic entrance. It will now be strictly driven by the scroll progress!
  }, [active, clonedScene]);

  // Target values for smooth interpolation
  const currentY = useRef(-8);
  const currentRot = useRef(0);

  useFrame((state) => {
    if (ref.current && active) {
      // The overall scrollProgress for this entire section is 0 to 1.
      // Step 0 occurs roughly between progress 0.0 and 0.25.
      // Let's normalize local progress for step 0 from 0.0 to 1.0
      const localProgress = Math.min(1, Math.max(0, scrollProgress.current / 0.25));

      // Map local progress to position and rotation
      // When localProgress is 0 (top of viewport), Y is lower (-2). As it approaches 0.1, it locks into 0.
      const targetY = localProgress < 0.1 ? THREE.MathUtils.lerp(-4, 0, localProgress * 10) : 0;
      
      // Full 180 degree rotation across the entirety of step 0 scrubbing
      const targetRot = localProgress * Math.PI;

      // Smoothly interpolate the actual position towards the target
      currentY.current = THREE.MathUtils.lerp(currentY.current, targetY, 0.1);
      currentRot.current = THREE.MathUtils.lerp(currentRot.current, targetRot, 0.1);

      ref.current.position.y = currentY.current + Math.sin(state.clock.elapsedTime * 1.5) * 0.1; // maintain slight bob
      ref.current.rotation.y = currentRot.current;
    }
  });

  return (
    <group ref={ref} scale={active ? 6 : 0}>
      <Center>
        <primitive object={clonedScene} />
      </Center>
    </group>
  );
}

function Step1Model({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  useEffect(() => {
    if (materialRef.current) gsap.to(materialRef.current, { opacity: active ? 1 : 0, duration: 0.5 });
  }, [active]);

  useFrame((state) => {
    if (ref.current && active) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1;
      ref.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={ref}>
      {/* Plane representing PCB grid */}
      <mesh rotation={[-Math.PI/2, 0, 0]}>
        <planeGeometry args={[4, 4, 10, 10]} />
        <meshStandardMaterial ref={materialRef} color="#00A3E0" wireframe transparent opacity={0} />
      </mesh>
      {/* Nodes */}
      {[-1,0,1].map(x => 
        [-1,0,1].map(z => (
          <Sphere key={`${x}-${z}`} args={[0.1, 16, 16]} position={[x*1.5, 0, z*1.5]}>
            <meshStandardMaterial color="#00F0FF" transparent opacity={active ? 0.9 : 0} emissive="#00F0FF" emissiveIntensity={0.5} />
          </Sphere>
        ))
      )}
    </group>
  );
}

function Step2Model({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  useEffect(() => {
    if (materialRef.current) gsap.to(materialRef.current, { opacity: active ? 1 : 0, duration: 0.5 });
  }, [active]);

  useFrame((state) => {
    if (ref.current && active) {
      ref.current.rotation.y += 0.01;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <group ref={ref}>
      <Cylinder args={[1.2, 1.2, 0.5, 64]} rotation={[Math.PI/2, 0, 0]}>
        <meshStandardMaterial ref={materialRef} color="#00A3E0" wireframe transparent opacity={0} />
      </Cylinder>
      <Torus args={[0.8, 0.1, 16, 64]} rotation={[Math.PI/2, 0, 0]} position={[0,0,0.5]}>
        <meshStandardMaterial color="#00A3E0" transparent opacity={active ? 1 : 0} />
      </Torus>
      <Torus args={[0.8, 0.1, 16, 64]} rotation={[Math.PI/2, 0, 0]} position={[0,0,-0.5]}>
        <meshStandardMaterial color="#00A3E0" transparent opacity={active ? 1 : 0} />
      </Torus>
      <Box args={[0.5, 0.5, 2]} position={[0,0,0]}>
         <meshStandardMaterial color="#00F0FF" transparent opacity={active ? 0.8 : 0} metalness={0.9} roughness={0.1} />
      </Box>
    </group>
  );
}

function Step3Model({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  useEffect(() => {
    if (materialRef.current) gsap.to(materialRef.current, { opacity: active ? 1 : 0, duration: 0.5 });
  }, [active]);

  useFrame((state) => {
    if (ref.current && active) {
      ref.current.rotation.x = Math.PI/4 + Math.sin(state.clock.elapsedTime) * 0.1;
      ref.current.rotation.y -= 0.003;
    }
  });

  return (
    <group ref={ref}>
      <Sphere args={[1, 32, 32]}>
        <meshStandardMaterial ref={materialRef} color="#00A3E0" wireframe transparent opacity={0} />
      </Sphere>
      {/* Orbiting element */}
      <mesh position={[1.5, 0, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="#00F0FF" transparent opacity={active ? 1 : 0} emissive="#00F0FF" emissiveIntensity={0.8} />
      </mesh>
      <group rotation={[0, 0, Math.PI/2]}>
        <Torus args={[1.5, 0.02, 16, 64]}>
          <meshBasicMaterial color="#00F0FF" transparent opacity={active ? 0.4 : 0} />
        </Torus>
      </group>
    </group>
  );
}

// Camera Controller that animates based on active step
function SceneController({ step }: { step: number }) {
  const { camera } = useThree();
  
  const cameraPositions = useMemo(() => [
    new THREE.Vector3(0, 0, 5),      // Step 0
    new THREE.Vector3(3, 3, 4),      // Step 1
    new THREE.Vector3(-2, 1, 5),     // Step 2
    new THREE.Vector3(0, -1, 4.5),   // Step 3
  ], []);

  useEffect(() => {
    gsap.to(camera.position, {
      x: cameraPositions[step].x,
      y: cameraPositions[step].y,
      z: cameraPositions[step].z,
      duration: 1.2,
      ease: "power2.inOut",
      overwrite: "auto"
    });
    // Let controls update target
    gsap.to(camera.rotation, {
       duration: 1.2,
       ease: "power2.inOut"
    });
  }, [step, camera, cameraPositions]);

  return null;
}

export default function ProductCanvas() {
  const [activeStep, setActiveStep] = useState(0);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const handleStepChange = (e: Event) => {
      const customEvent = e as CustomEvent<number>;
      setActiveStep(customEvent.detail);
    };
    const handleScrollProgress = (e: Event) => {
      const customEvent = e as CustomEvent<number>;
      scrollProgress.current = customEvent.detail;
    };

    window.addEventListener('product-step-change', handleStepChange);
    window.addEventListener('product-scroll-progress', handleScrollProgress);
    
    return () => {
      window.removeEventListener('product-step-change', handleStepChange);
      window.removeEventListener('product-scroll-progress', handleScrollProgress);
    }
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas 
        gl={{ alpha: true, antialias: true }} 
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.2} />
        <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={2} color="#00F0FF" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#00A3E0" />
        
        <SceneController step={activeStep} />

        <Step0Model active={activeStep === 0} scrollProgress={scrollProgress} />
        <Step1Model active={activeStep === 1} />
        <Step2Model active={activeStep === 2} />
        <Step3Model active={activeStep === 3} />

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          enableRotate={false} 
        />
      </Canvas>
    </div>
  );
}
