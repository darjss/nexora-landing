import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Environment } from '@react-three/drei';
import * as THREE from 'three';

const AsciiTunnel = () => {
  const meshRef = useRef(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      // move camera through tunnel
      state.camera.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 5 + 5;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <cylinderGeometry args={[5, 5, 40, 32, 1, true]} />
        <meshBasicMaterial color="#00ff00" wireframe={true} transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

export default function TerminalScene() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <fog attach="fog" args={['#050505', 0, 30]} />
        <AsciiTunnel />
        <Text 
          position={[0, 0, -10]} 
          fontSize={3} 
          color="#00ff00" 
          font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxTOlOV.woff"
          material-toneMapped={false}
        >
          {`>_NEXORA`}
        </Text>
      </Canvas>
    </div>
  );
}