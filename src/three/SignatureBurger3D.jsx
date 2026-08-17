import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { HeroBurger3D } from './HeroBurger3D';
import * as THREE from 'three';

export function SignatureBurger3D() {
  const containerRef = useRef();

  useFrame((state, delta) => {
    if (containerRef.current) {
      // Soft ambient bobbing & tilt towards mouse cursor
      const t = state.clock.getElapsedTime();
      containerRef.current.position.y = Math.sin(t * 1.5) * 0.08;
      
      const targetRotY = state.pointer.x * 0.4;
      const targetRotX = -state.pointer.y * 0.3;
      
      containerRef.current.rotation.y = THREE.MathUtils.lerp(containerRef.current.rotation.y, targetRotY, 0.05);
      containerRef.current.rotation.x = THREE.MathUtils.lerp(containerRef.current.rotation.x, targetRotX, 0.05);
    }
  });

  return (
    <group ref={containerRef} position={[0, 0, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Assembled burger with scrollProgress = 0 */}
      <HeroBurger3D scrollProgress={0} />
    </group>
  );
}
