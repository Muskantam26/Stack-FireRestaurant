import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls, Environment } from '@react-three/drei';

export function BurgerCanvas({ children, cameraPosition = [0, 0, 5], fov = 45, enableOrbit = false }) {
  return (
    <Canvas
      camera={{ position: cameraPosition, fov }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: enableOrbit ? 'auto' : 'none' }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-5, 3, -5]} intensity={0.8} color="#FFF5E6" />
      <pointLight position={[0, -2, 3]} intensity={0.5} color="#C85C32" />

      <Suspense fallback={null}>
        {children}
        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.6}
          scale={7}
          blur={2}
          far={4.5}
          color="#211A16"
        />
        <Environment preset="city" />
      </Suspense>

      {enableOrbit && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />}
    </Canvas>
  );
}
