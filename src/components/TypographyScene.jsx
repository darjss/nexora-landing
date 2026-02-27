import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Environment, ScrollControls, Scroll, useScroll } from '@react-three/drei';

const InfiniteText = () => {
  const scroll = useScroll();
  const groupRef = useRef(null);

  useFrame(() => {
    // scroll.offset goes from 0 to 1
    if (groupRef.current) {
      groupRef.current.position.y = scroll.offset * 15;
      groupRef.current.rotation.x = scroll.offset * Math.PI * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 20 }).map((_, i) => (
        <Text
          key={i}
          position={[0, -i * 1.5, -i * 2]}
          fontSize={2}
          color="#ffffff"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
          material-toneMapped={false}
          outlineWidth={0.05}
          outlineColor="#ff00ff"
        >
          NEXORA
        </Text>
      ))}
    </group>
  );
};

export default function TypographyScene() {
  return (
    <div className="w-full h-screen fixed inset-0 z-0 bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={1} />
        <ScrollControls pages={4} damping={0.2}>
          <InfiniteText />
          <Scroll html>
            <div className="w-full" style={{ height: '400vh' }}>
              {/* HTML Content injected via overlay */}
            </div>
          </Scroll>
        </ScrollControls>
      </Canvas>
    </div>
  );
}