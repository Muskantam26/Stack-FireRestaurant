import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function IngredientSingle3D({ index = 0 }) {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.7;
      meshRef.current.rotation.x = Math.sin(Date.now() * 0.0015) * 0.15;
    }
  });

  // Render individual ingredient based on index
  const renderIngredient = () => {
    switch (index) {
      case 0:
        // Smashed Beef Patty
        return (
          <group scale={[1.3, 1.3, 1.3]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[1.3, 1.25, 0.35, 32]} />
              <meshStandardMaterial color="#3A2216" roughness={0.8} metalness={0.05} />
            </mesh>
            {[-0.5, 0, 0.5].map((z, idx) => (
              <mesh key={idx} position={[0, 0.18, z]} rotation={[0, Math.PI / 4, 0]}>
                <boxGeometry args={[2.2, 0.02, 0.04]} />
                <meshStandardMaterial color="#1E100A" roughness={0.9} />
              </mesh>
            ))}
          </group>
        );
      case 1:
        // Aged Cheddar
        return (
          <group scale={[1.4, 1.4, 1.4]} rotation={[0.4, 0, 0]}>
            <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
              <boxGeometry args={[2.2, 2.2, 0.08]} />
              <meshStandardMaterial color="#F5A823" roughness={0.3} emissive="#D98A18" emissiveIntensity={0.15} />
            </mesh>
          </group>
        );
      case 2:
        // Crisp Lettuce
        return (
          <group scale={[1.4, 1.4, 1.4]}>
            {Array.from({ length: 5 }).map((_, i) => {
              const angle = (i / 5) * Math.PI * 2;
              const x = Math.cos(angle) * 0.4;
              const z = Math.sin(angle) * 0.4;
              return (
                <mesh key={i} position={[x, 0, z]} rotation={[0.2, angle, 0.3]}>
                  <cylinderGeometry args={[0.7, 0.9, 0.1, 12]} />
                  <meshStandardMaterial color="#587A38" roughness={0.5} side={THREE.DoubleSide} />
                </mesh>
              );
            })}
          </group>
        );
      case 3:
        // Fire-Roasted Tomato
        return (
          <group scale={[1.4, 1.4, 1.4]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[1.1, 1.1, 0.22, 32]} />
              <meshStandardMaterial color="#D64127" roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.3, 0.9, 16]} />
              <meshStandardMaterial color="#B52C16" roughness={0.2} transparent opacity={0.9} />
            </mesh>
          </group>
        );
      case 4:
        // House Sauce Droplet
        return (
          <group scale={[1.3, 1.3, 1.3]}>
            <mesh castShadow receiveShadow position={[0, 0.1, 0]}>
              <sphereGeometry args={[1.0, 32, 24]} />
              <meshStandardMaterial color="#C85C32" roughness={0.25} metalness={0.1} />
            </mesh>
          </group>
        );
      default:
        return null;
    }
  };

  return <group ref={meshRef}>{renderIngredient()}</group>;
}
