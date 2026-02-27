import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshDistortMaterial, Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const Blob = () => {
  const meshRef = useRef(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.5}>
        <torusGeometry args={[1.5, 0.6, 64, 128]} />
        <MeshDistortMaterial
          color="#00ff88"
          envMapIntensity={2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.9}
          roughness={0.1}
          distort={0.4}
          speed={3}
          transmission={1}
          thickness={1}
        />
      </mesh>
    </Float>
  );
};

export default function HeroScene() {
  return (
    <div className="w-full h-screen absolute inset-0 z-0 bg-[#0a0a0a]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <spotLight position={[-10, -10, -10]} intensity={2} color="#00ff88" />
        <Blob />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}