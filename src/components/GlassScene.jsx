import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshTransmissionMaterial, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

const GlassDiamond = () => {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <octahedronGeometry args={[2.5, 0]} />
        <MeshTransmissionMaterial 
          backside
          backsideThickness={1}
          thickness={2}
          chromaticAberration={1.2}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.3}
          temporalDistortion={0.1}
          ior={1.5}
          color="#e0e0e0"
        />
      </mesh>
    </Float>
  );
};

export default function GlassScene() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 bg-[#d4d4d8]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <directionalLight position={[-10, -10, -10]} intensity={1} color="#6366f1" />
        <GlassDiamond />
        
        {/* Background text to be distorted by the glass */}
        <Text 
          position={[0, 0, -5]} 
          fontSize={6} 
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
          color="#18181b"
          letterSpacing={-0.05}
        >
          NEXORA
        </Text>
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}