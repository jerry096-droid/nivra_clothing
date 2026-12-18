"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function SilkSculpture({ macroMode }: { macroMode: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += 0.003;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={macroMode ? 2.4 : 1.65}>
        <torusKnotGeometry args={[1, 0.34, 220, 48, 2, 3]} />
        <MeshDistortMaterial
          color="#D6A59D"
          roughness={0.22}
          metalness={0.35}
          distort={0.28}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

export default function AtelierScene({ macroMode }: { macroMode: boolean }) {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }}>
        <color attach="background" args={["#FAF7F2"]} />
        <ambientLight intensity={0.9} color="#FFF8F0" />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#FFE4DE" />
        <pointLight position={[-4, -3, 3]} intensity={1.4} color="#C8968E" />

        <SilkSculpture macroMode={macroMode} />

        <Sparkles
          count={45}
          scale={6}
          size={1.8}
          speed={0.3}
          color="#C8968E"
        />

        <Environment preset="studio" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
