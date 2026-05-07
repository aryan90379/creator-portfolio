'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingOrbs() {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
        <mesh position={[2, 1, -5]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.15} wireframe />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[-3, -1, -4]}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.1} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

export function SceneBackground() {
  return (
    <div className="fixed inset-0 -z-20 h-full w-full bg-[#050505]">
      {/* Subtle CSS Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent z-10" />
      
      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 5] }}>
        <fog attach="fog" args={['#050505', 3, 10]} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <FloatingOrbs />
      </Canvas>
    </div>
  );
}