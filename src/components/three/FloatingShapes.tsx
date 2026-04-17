import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, Torus, Sphere } from "@react-three/drei";
import * as THREE from "three";

function Scene() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-5, -3, -2]} intensity={2} color="#d946ef" />
      <pointLight position={[5, 3, -2]} intensity={2} color="#06b6d4" />

      {/* Big distorted icosahedron - center back */}
      <Float speed={1.4} rotationIntensity={1} floatIntensity={2}>
        <Icosahedron args={[1.4, 1]} position={[2.2, 0.4, -1]}>
          <MeshDistortMaterial
            color="#a855f7"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.6}
          />
        </Icosahedron>
      </Float>

      {/* Torus knot - top left */}
      <Float speed={1.8} rotationIntensity={2} floatIntensity={1.5}>
        <Torus args={[0.6, 0.22, 32, 64]} position={[-2.4, 1.2, 0]}>
          <meshStandardMaterial
            color="#f472b6"
            roughness={0.3}
            metalness={0.7}
            emissive="#ec4899"
            emissiveIntensity={0.3}
          />
        </Torus>
      </Float>

      {/* Small sphere - bottom */}
      <Float speed={2.2} rotationIntensity={1} floatIntensity={2.5}>
        <Sphere args={[0.45, 32, 32]} position={[-1.5, -1.4, 0.5]}>
          <MeshDistortMaterial
            color="#22d3ee"
            distort={0.5}
            speed={3}
            roughness={0.1}
            metalness={0.8}
          />
        </Sphere>
      </Float>

      {/* Tiny accent sphere */}
      <Float speed={3} rotationIntensity={0.5} floatIntensity={3}>
        <Sphere args={[0.2, 16, 16]} position={[1.6, -1.6, 1]}>
          <meshStandardMaterial
            color="#fb923c"
            emissive="#f97316"
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </Sphere>
      </Float>
    </group>
  );
}

export default function FloatingShapes({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
