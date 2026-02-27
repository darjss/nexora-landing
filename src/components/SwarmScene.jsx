import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Instances, Instance, Environment } from '@react-three/drei';
import * as THREE from 'three';

const Particles = () => {
  const count = 4000;
  const meshRef = useRef(null);
  const tempObject = new THREE.Object3D();

  const particles = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      const scale = Math.random() * 0.1 + 0.05;
      data.push({ x, y, z, scale, initialX: x, initialY: y, initialZ: z, speed: Math.random() * 0.02 });
    }
    return data;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    particles.forEach((p, i) => {
      tempObject.position.set(
        p.initialX + Math.sin(time * p.speed + i) * 2,
        p.initialY + Math.cos(time * p.speed + i) * 2,
        p.initialZ + Math.sin(time * p.speed * 0.5) * 2
      );
      tempObject.scale.setScalar(p.scale);
      tempObject.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObject.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    meshRef.current.rotation.y = time * 0.05;
    meshRef.current.rotation.x = time * 0.02;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial 
        color="#ff0044" 
        transmission={0.9} 
        roughness={0.2} 
        thickness={0.5} 
        envMapIntensity={2} 
      />
    </instancedMesh>
  );
};

export default function SwarmScene() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 bg-[#f4f4f5]">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={2} />
        <directionalLight position={[10, 10, 10]} intensity={3} />
        <Particles />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}