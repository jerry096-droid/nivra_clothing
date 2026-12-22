"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Float, useTexture, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export interface OutfitAngles {
  front?: string;
  back?: string;
  left?: string;
  right?: string;
  shade?: string;
}

function TexturedGarment({
  frontUrl,
  backUrl,
}: {
  frontUrl: string;
  backUrl: string;
}) {
  const [frontTex, backTex] = useTexture([frontUrl, backUrl]);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  backTex.colorSpace = THREE.SRGBColorSpace;

  return (
    <group>
      {/* Front Couture Panel */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[1.95, 2.55, 24, 24]} />
        <meshStandardMaterial
          map={frontTex}
          roughness={0.35}
          metalness={0.08}
        />
      </mesh>

      {/* Back Couture Panel */}
      <mesh position={[0, 0, -0.04]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.95, 2.55, 24, 24]} />
        <meshStandardMaterial
          map={backTex}
          roughness={0.35}
          metalness={0.08}
        />
      </mesh>

      {/* Luxury Deep Plum & Muted Mauve Couture Frame Rim */}
      <mesh>
        <boxGeometry args={[2.02, 2.62, 0.06]} />
        <meshStandardMaterial
          color="#563B43"
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
}

function SilkFallbackSculpture({ shade }: { shade?: string }) {
  const colorMap: Record<string, string> = {
    "Dusty Rose": "#D9BDB9",
    "Soft Ivory": "#F7F0EC",
    "Muted Mauve": "#A87578",
    "Deep Plum": "#563B43",
  };
  const tint = (shade && colorMap[shade]) || "#D9BDB9";

  return (
    <mesh>
      <torusKnotGeometry args={[0.85, 0.28, 160, 32]} />
      <meshStandardMaterial
        color={tint}
        emissive="#563B43"
        emissiveIntensity={0.12}
        roughness={0.25}
        metalness={0.4}
      />
    </mesh>
  );
}
function CameraRig({
  view,
  controlsRef,
}: {
  view: string;
  controlsRef: React.RefObject<any>;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 4.1));

  useEffect(() => {
    if (view === "front") targetPos.current.set(0, 0, 4.1);
    else if (view === "back") targetPos.current.set(0, 0, -4.1);
    else if (view === "left") targetPos.current.set(-4.1, 0, 0);
    else if (view === "right") targetPos.current.set(4.1, 0, 0);
    else if (view === "upper") targetPos.current.set(0, 3.1, 2.8);
  }, [view]);

  useFrame(() => {
    camera.position.lerp(targetPos.current, 0.08);
    if (controlsRef.current) {
      controlsRef.current.update();
    }
  });

  return null;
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
  const [view, setView] = useState<"auto" | "front" | "back" | "left" | "right" | "upper">("auto");
  const controlsRef = useRef<any>(null);

  const hasImage = Boolean(image && image.length > 5);
  const resolvedFront = image || "/logo.png";
  const resolvedBack = backImage && backImage.length > 5 ? backImage : resolvedFront;

  return (
    <div className="relative w-full h-72 bg-gradient-to-b from-[#D9BDB9]/40 to-[#A87578]/20 overflow-hidden select-none">
      <Canvas camera={{ position: [0, 0, 4.1], fov: 40 }}>
        <ambientLight intensity={1.15} color="#F7F0EC" />
        <directionalLight position={[4, 5, 5]} intensity={1.4} color="#F7F0EC" />
        <pointLight position={[-4, -3, -4]} intensity={1.1} color="#A87578" />

        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.35}>
          <Suspense fallback={<SilkFallbackSculpture shade={shade} />}>
            {hasImage ? (
              <TexturedGarment frontUrl={resolvedFront} backUrl={resolvedBack} />
            ) : (
              <SilkFallbackSculpture shade={shade} />
            )}
          </Suspense>
        </Float>

        <Sparkles count={22} scale={4.5} size={1.4} speed={0.25} color="#A87578" />

        {view !== "auto" && <CameraRig view={view} controlsRef={controlsRef} />}

        <OrbitControls
          ref={controlsRef}
          enableZoom={true}
          minDistance={2.6}
          maxDistance={6}
          enablePan={false}
          autoRotate={view === "auto"}
          autoRotateSpeed={1.8}
          onStart={() => setView("auto")}
        />
      </Canvas>

      {/* Camera Angle Controls (Front / Back / Left / Right / Upper) */}
      <div className="absolute bottom-2 inset-x-2 flex flex-wrap justify-center gap-1 z-10">
        {(["front", "back", "left", "right", "upper"] as const).map((angle) => (
          <button
            key={angle}
            type="button"
            onClick={() => setView(angle)}
            className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] border transition ${
              view === angle
                ? "bg-[#563B43] text-[#F7F0EC] border-[#563B43]"
                : "bg-[#F7F0EC]/90 text-[#563B43] border-[#D9BDB9] hover:bg-[#D9BDB9]"
            }`}
          >
            {angle}
          </button>
        ))}
      </div>
    </div>
  );
}
