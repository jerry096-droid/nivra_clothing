"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Float, useTexture } from "@react-three/drei";
import * as THREE from "three";

interface OutfitProps {
  image?: string;
  backImage?: string;
  shade?: string;
  viewAngle: number;
}

function GarmentMesh({ image, backImage, shade, viewAngle }: OutfitProps) {
  const groupRef = useRef<THREE.Group>(null);

  const shadeColor =
    shade?.toLowerCase().includes("plum")
      ? "#563B43"
      : shade?.toLowerCase().includes("ivory")
      ? "#F7F0EC"
      : "#A87578";

  const hasFront = Boolean(image && image.trim().length > 0);
  const hasBack = Boolean(backImage && backImage.trim().length > 0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      viewAngle,
      delta * 5
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={groupRef}>
        <RoundedBox args={[2.1, 2.8, 0.14]} radius={0.06} smoothness={4}>
          <meshStandardMaterial
            color={shadeColor}
            roughness={0.45}
            metalness={0.1}
          />
        </RoundedBox>

        {hasFront && <FrontTexturePlane url={image!} />}
        {hasBack && <BackTexturePlane url={backImage!} />}
      </group>
    </Float>
  );
}

function FrontTexturePlane({ url }: { url: string }) {
  const texture = useTexture(url);
  return (
    <mesh position={[0, 0, 0.08]}>
      <planeGeometry args={[1.95, 2.65]} />
      <meshStandardMaterial map={texture} roughness={0.4} />
    </mesh>
  );
}

function BackTexturePlane({ url }: { url: string }) {
  const texture = useTexture(url);
  return (
    <mesh position={[0, 0, -0.08]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[1.95, 2.65]} />
      <meshStandardMaterial map={texture} roughness={0.4} />
    </mesh>
  );
}

export default function Outfit3DViewer({
  image,
  backImage,
  shade,
}: {
  image?: string;
  backImage?: string;
  shade?: string;
}) {
  const [angle, setAngle] = useState(0);

  return (
    <div className="relative h-72 w-full bg-[#F7F0EC]">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }}>
        <ambientLight intensity={1.3} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} />
        <directionalLight position={[-3, -2, -4]} intensity={0.6} />
        <GarmentMesh
          image={image}
          backImage={backImage}
          shade={shade}
          viewAngle={angle}
        />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      <div className="absolute bottom-2.5 inset-x-0 flex justify-center gap-1.5 px-2">
        {[
          { label: "Front", val: 0 },
          { label: "Left", val: Math.PI / 2 },
          { label: "Back", val: Math.PI },
          { label: "Right", val: -Math.PI / 2 },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => setAngle(btn.val)}
            className="px-2.5 py-1 text-[10px] uppercase tracking-wider bg-[#F7F0EC]/90 text-[#563B43] border border-[#D9BDB9] hover:bg-[#563B43] hover:text-[#F7F0EC] transition"
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
