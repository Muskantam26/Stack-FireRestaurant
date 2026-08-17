import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Sesame Seeds generator
function SesameSeeds() {
  const seeds = useMemo(() => {
    const items = [];
    const count = 45;
    for (let i = 0; i < count; i++) {
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * (Math.PI * 0.35); // top dome of bun
      const radius = 1.35;
      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.cos(theta) + 0.1;
      const z = radius * Math.sin(theta) * Math.sin(phi);
      const rotX = Math.random() * 0.5;
      const rotY = Math.random() * Math.PI;
      const rotZ = Math.random() * 0.5;
      items.push({ position: [x, y, z], rotation: [rotX, rotY, rotZ], scale: [0.035, 0.08, 0.035] });
    }
    return items;
  }, []);

  return (
    <group>
      {seeds.map((seed, idx) => (
        <mesh key={idx} position={seed.position} rotation={seed.rotation} scale={seed.scale}>
          <capsuleGeometry args={[0.5, 1, 4, 8]} />
          <meshStandardMaterial color="#FFFDF0" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

// Procedural Melted Cheese Mesh with Drooping Corners
function MeltedCheese() {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const size = 1.5;
    const radius = 0.2;
    s.moveTo(-size + radius, -size);
    s.lineTo(size - radius, -size);
    s.quadraticCurveTo(size, -size, size, -size + radius);
    s.lineTo(size, size - radius);
    s.quadraticCurveTo(size, size, size - radius, size);
    s.lineTo(-size + radius, size);
    s.quadraticCurveTo(-size, size, -size, size - radius);
    s.lineTo(-size, -size + radius);
    s.quadraticCurveTo(-size, -size, -size + radius, -size);
    return s;
  }, []);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.05,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.03
    }),
    []
  );

  return (
    <mesh rotation={[-Math.PI / 2, 0, Math.PI / 4]} position={[0, 0, 0]}>
      <extrudeGeometry args={[shape, extrudeSettings]} />
      <meshStandardMaterial
        color="#F5A823"
        roughness={0.25}
        metalness={0.1}
        emissive="#D98A18"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

// Crisp Ruffled Lettuce
function CrispLettuce() {
  return (
    <group>
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const x = Math.cos(angle) * 0.6;
        const z = Math.sin(angle) * 0.6;
        return (
          <mesh key={i} position={[x, 0, z]} rotation={[0.2 * Math.sin(i), angle, 0.3 * Math.cos(i)]}>
            <cylinderGeometry args={[0.9, 1.2, 0.08, 12, 1, false]} />
            <meshStandardMaterial
              color="#587A38"
              roughness={0.5}
              roughnessMap={null}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function HeroBurger3D({ scrollProgress = 0 }) {
  const groupRef = useRef();

  // Individual layer refs for animated separation
  const topBunRef = useRef();
  const sauceRef = useRef();
  const tomatoRef = useRef();
  const cheeseRef = useRef();
  const pattyRef = useRef();
  const lettuceRef = useRef();
  const bottomBunRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle continuous rotation
      groupRef.current.rotation.y += delta * 0.4;
      
      // Mouse tilt parallax
      const pointerX = state.pointer.x * 0.25;
      const pointerY = state.pointer.y * 0.2;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointerY, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -pointerX, 0.05);
    }

    // Scroll disassembly vertical offsets multiplier
    const factor = scrollProgress; // 0 (assembled) to 1 (fully disassembled)

    if (topBunRef.current) {
      topBunRef.current.position.y = THREE.MathUtils.lerp(topBunRef.current.position.y, 1.35 + factor * 2.8, 0.1);
    }
    if (sauceRef.current) {
      sauceRef.current.position.y = THREE.MathUtils.lerp(sauceRef.current.position.y, 0.95 + factor * 1.9, 0.1);
    }
    if (tomatoRef.current) {
      tomatoRef.current.position.y = THREE.MathUtils.lerp(tomatoRef.current.position.y, 0.65 + factor * 1.2, 0.1);
    }
    if (cheeseRef.current) {
      cheeseRef.current.position.y = THREE.MathUtils.lerp(cheeseRef.current.position.y, 0.35 + factor * 0.5, 0.1);
    }
    if (pattyRef.current) {
      pattyRef.current.position.y = THREE.MathUtils.lerp(pattyRef.current.position.y, 0.0 - factor * 0.2, 0.1);
    }
    if (lettuceRef.current) {
      lettuceRef.current.position.y = THREE.MathUtils.lerp(lettuceRef.current.position.y, -0.4 - factor * 0.9, 0.1);
    }
    if (bottomBunRef.current) {
      bottomBunRef.current.position.y = THREE.MathUtils.lerp(bottomBunRef.current.position.y, -0.85 - factor * 1.8, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* 01: TOP BUN */}
      <group ref={topBunRef} position={[0, 1.35, 0]}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <sphereGeometry args={[1.45, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
          <meshStandardMaterial
            color="#D98A3C"
            roughness={0.45}
            metalness={0.05}
          />
        </mesh>

        {/* Bun Inside Face */}
        <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.44, 32]} />
          <meshStandardMaterial color="#E9B472" roughness={0.6} />
        </mesh>

        {/* Sesame Seeds */}
        <SesameSeeds />
      </group>

      {/* 02: HOUSE SAUCE & PICKLES */}
      <group ref={sauceRef} position={[0, 0.95, 0]}>
        {/* Drizzled Sauce */}
        <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.3, 1.25, 24]} />
          <meshStandardMaterial color="#C85C32" roughness={0.2} transparent opacity={0.9} />
        </mesh>

        {/* Pickle Slices */}
        {[-0.6, 0.5].map((x, idx) => (
          <mesh key={idx} position={[x, 0.05, (idx === 0 ? 0.4 : -0.3)]} rotation={[0.1, idx * 1.2, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.06, 18]} />
            <meshStandardMaterial color="#4E6B39" roughness={0.45} />
          </mesh>
        ))}
      </group>

      {/* 03: FIRE-ROASTED TOMATO SLICES */}
      <group ref={tomatoRef} position={[0, 0.65, 0]}>
        {[-0.45, 0.45].map((offset, idx) => (
          <group key={idx} position={[offset, 0, (idx === 0 ? -0.2 : 0.2)]} rotation={[0.08, idx * 0.8, 0.05]}>
            {/* Tomato Slice Body */}
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.78, 0.78, 0.12, 28]} />
              <meshStandardMaterial color="#D64127" roughness={0.3} metalness={0.1} />
            </mesh>
            {/* Tomato Seeds/Juice ring */}
            <mesh position={[0, 0.065, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.2, 0.65, 16]} />
              <meshStandardMaterial color="#B52C16" roughness={0.2} transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 04: MELTED AGED CHEDDAR */}
      <group ref={cheeseRef} position={[0, 0.35, 0]}>
        <MeltedCheese />
      </group>

      {/* 05: FLAME-GRILLED SMASHED BEEF PATTY */}
      <group ref={pattyRef} position={[0, 0, 0]}>
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[1.52, 1.48, 0.35, 36]} />
          <meshStandardMaterial
            color="#3A2216"
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
        {/* Grill Marks */}
        {[-0.6, -0.2, 0.2, 0.6].map((z, idx) => (
          <mesh key={idx} position={[0, 0.18, z]} rotation={[0, Math.PI / 4, 0]}>
            <boxGeometry args={[2.4, 0.02, 0.04]} />
            <meshStandardMaterial color="#1E100A" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* 06: CRISP LETTUCE */}
      <group ref={lettuceRef} position={[0, -0.4, 0]}>
        <CrispLettuce />
      </group>

      {/* 07: TOASTED BOTTOM BUN */}
      <group ref={bottomBunRef} position={[0, -0.85, 0]}>
        <mesh castShadow receiveShadow position={[0, -0.2, 0]}>
          <cylinderGeometry args={[1.42, 1.35, 0.45, 32]} />
          <meshStandardMaterial color="#D98A3C" roughness={0.5} />
        </mesh>
        {/* Inner toasted surface */}
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.4, 32]} />
          <meshStandardMaterial color="#C4792E" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}
