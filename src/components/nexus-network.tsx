"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const HUBS = [
  new THREE.Vector3(-0.88, 0.26, 0.15),
  new THREE.Vector3(-0.5, 0.76, -0.18),
  new THREE.Vector3(0.16, 0.2, 0.28),
  new THREE.Vector3(0.82, 0.63, -0.16),
  new THREE.Vector3(0.54, -0.42, 0.2),
  new THREE.Vector3(-0.32, -0.66, -0.1),
];

const COLORS = ["#49e9dd", "#b15cff", "#42bfff", "#ff52bb", "#a84dff", "#ff5cb6"];
const NODE_TITLES = ["Skills", "Projects", "Challenges", "Mentors", "Opportunities", "Growth path"];

function randomUnit(value: number) {
  const number = Math.sin(value * 127.1 + 311.7) * 43758.5453123;
  return number - Math.floor(number);
}

function OpportunityGraph({ selected, onSelect }: { selected: number; onSelect: (node: number) => void }) {
  const network = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const particleGeometry = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];

    HUBS.forEach((hub, cluster) => {
      for (let index = 0; index < 220; index += 1) {
        const seed = (cluster + 1) * (index + 1);
        const spread = 0.08 + randomUnit(seed + 1) * 0.33;
        const theta = randomUnit(seed + 2) * Math.PI * 2;
        const vertical = (randomUnit(seed + 3) * 2 - 1) * spread * 0.9;
        const horizontal = Math.sqrt(Math.max(0, spread * spread - vertical * vertical));
        const x = hub.x + Math.cos(theta) * horizontal;
        const y = hub.y + vertical;
        const z = hub.z + Math.sin(theta) * horizontal;
        positions.push(x, y, z);
        new THREE.Color(COLORS[cluster]).toArray(colors, colors.length);
      }
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geometry;
  }, []);

  const connectionGeometry = useMemo(() => {
    const positions: number[] = [];
    HUBS.forEach((hub, index) => {
      const target = HUBS[(index + 1) % HUBS.length];
      positions.push(...hub.toArray(), ...target.toArray());
      positions.push(...hub.toArray(), 0, 0, 0);
      if (index < HUBS.length - 2) {
        positions.push(...hub.toArray(), ...HUBS[(index + 3) % HUBS.length].toArray());
      }
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame((_, delta) => {
    if (network.current && !reduceMotion) network.current.rotation.y += delta * 0.065;
  });

  return (
    <group ref={network} scale={1.12}>
      <points geometry={particleGeometry}>
        <pointsMaterial
          vertexColors
          size={0.025}
          sizeAttenuation
          transparent
          opacity={0.86}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments geometry={connectionGeometry}>
        <lineBasicMaterial color="#b692ff" transparent opacity={0.28} />
      </lineSegments>
      {HUBS.map((hub, index) => {
        const isSelected = Math.floor(selected / 5) === index;
        return (
          <group key={NODE_TITLES[index]} position={hub.toArray()} onClick={(event) => {
            event.stopPropagation();
            onSelect(index * 5);
          }}>
            <mesh>
              <sphereGeometry args={[isSelected ? 0.085 : 0.06, 16, 12]} />
              <meshStandardMaterial color="#a8ffff" emissive={COLORS[index]} emissiveIntensity={2.6} />
            </mesh>
            <mesh scale={isSelected ? 1.8 : 1.35}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshBasicMaterial color={COLORS[index]} transparent opacity={0.14} />
            </mesh>
            {isSelected && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.14, 0.009, 6, 32]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.75} />
              </mesh>
            )}
          </group>
        );
      })}
      <mesh>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshBasicMaterial color="#7effff" transparent opacity={0.32} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#f4ffff" />
      </mesh>
    </group>
  );
}

export default function NexusNetwork({ selected, onSelect }: { selected: number; onSelect: (node: number) => void }) {
  return (
    <div className="nexus-canvas" role="img" aria-label="Interactive three-dimensional opportunity graph with glowing particle clusters">
      <Canvas camera={{ position: [0, 0, 3.4], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[2, 2, 3]} color="#38c5ff" intensity={12} />
        <OpportunityGraph selected={selected} onSelect={onSelect} />
      </Canvas>
    </div>
  );
}
