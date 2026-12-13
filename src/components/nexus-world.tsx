"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Maximize2, Minimize2, RotateCcw, Scan, ZoomIn, ZoomOut } from "lucide-react";

export type WorldId = "campus" | "innovation" | "growth" | "ai" | "impact";
export type NexEmotion = "idle" | "happy" | "thinking" | "scanning" | "speaking" | "celebrating" | "surprised" | "waving" | "sleeping";

const islandColors: Record<WorldId, { grass: string; rock: string; glow: string }> = {
  campus: { grass: "#67d891", rock: "#6556c8", glow: "#83f4df" },
  innovation: { grass: "#ff9d73", rock: "#8d4cbd", glow: "#ffdc82" },
  growth: { grass: "#b2e86f", rock: "#4588ae", glow: "#a7ffff" },
  ai: { grass: "#68d7e8", rock: "#5b50b6", glow: "#ff93de" },
  impact: { grass: "#9bdd74", rock: "#4b8b83", glow: "#ffdc82" },
};

const islandPositions: Record<WorldId, [number, number, number]> = {
  campus: [-2.7, 0.08, -0.15],
  innovation: [2.7, 0.48, -0.15],
  growth: [-1.45, 0.18, -1.65],
  ai: [1.45, 0.02, -1.65],
  impact: [0, 0.25, 1.35],
};

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.055, 0.28, 6]} />
        <meshStandardMaterial color="#76503c" />
      </mesh>
      <mesh position={[0, 0.37, 0]} castShadow>
        <coneGeometry args={[0.2, 0.48, 7]} />
        <meshStandardMaterial color="#43c98b" roughness={0.8} />
      </mesh>
      <mesh position={[0.03, 0.54, 0.015]} scale={0.58}>
        <coneGeometry args={[0.19, 0.35, 7]} />
        <meshStandardMaterial color="#89e68c" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Island({
  id,
  position,
  selected,
  onSelect,
  reduceMotion,
}: {
  id: WorldId;
  position: [number, number, number];
  selected: boolean;
  onSelect: (id: WorldId) => void;
  reduceMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const colors = islandColors[id];
  const phase = id === "campus" ? 0 : id === "innovation" ? 1.2 : id === "growth" ? 2.4 : id === "ai" ? 3.5 : 4.7;

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    if (!reduceMotion) {
      group.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + phase) * 0.09;
      group.current.rotation.y += delta * (selected ? 0.14 : 0.055);
      const targetScale = selected ? 1.07 : hovered ? 1.035 : 1;
      const scaleEase = 1 - Math.exp(-delta * 9);
      group.current.scale.x += (targetScale - group.current.scale.x) * scaleEase;
      group.current.scale.y += (targetScale - group.current.scale.y) * scaleEase;
      group.current.scale.z += (targetScale - group.current.scale.z) * scaleEase;
    } else {
      group.current.scale.setScalar(selected ? 1.07 : hovered ? 1.035 : 1);
    }
  });

  return (
    <group
      ref={group}
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = "auto"; }}
    >
      {(selected || hovered) && (
        <mesh position={[0, 0.56, 0]}>
          <torusGeometry args={[1.18, selected ? 0.025 : 0.016, 8, 64]} />
          <meshBasicMaterial color={colors.glow} transparent opacity={selected ? 0.95 : 0.6} />
        </mesh>
      )}
      <mesh position={[0, -0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.95, 1.05, 8, 1]} />
        <meshStandardMaterial color={colors.rock} roughness={0.78} flatShading />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.16, 1.05, 0.18, 10]} />
        <meshStandardMaterial color={colors.grass} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.58, 0]} receiveShadow>
        <cylinderGeometry args={[0.99, 1.08, 0.08, 10]} />
        <meshStandardMaterial color="#a6e89a" roughness={0.9} />
      </mesh>
      <mesh position={[-0.67, -0.32, 0.1]} rotation={[0.1, 0.2, -0.4]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color={colors.glow} emissive={colors.glow} emissiveIntensity={0.25} roughness={0.25} />
      </mesh>
      <mesh position={[0.69, -0.36, -0.04]} rotation={[0.4, 0.3, 0.2]} scale={0.7}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#8feaff" emissive="#43c9ff" emissiveIntensity={0.3} roughness={0.2} />
      </mesh>
      <Tree position={[-0.7, 0.58, -0.2]} scale={0.72} />
      <Tree position={[0.72, 0.58, 0.18]} scale={0.54} />

      {id === "campus" && (
        <group position={[0, 0.62, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow><boxGeometry args={[0.76, 0.48, 0.5]} /><meshStandardMaterial color="#f4f4ff" /></mesh>
          <mesh position={[0, 0.51, 0]}><coneGeometry args={[0.57, 0.28, 4]} /><meshStandardMaterial color="#5366d8" /></mesh>
          {[-0.22, 0, 0.22].map((x) => <mesh key={x} position={[x, 0.22, 0.26]}><boxGeometry args={[0.1, 0.21, 0.025]} /><meshStandardMaterial color="#5cd8ec" emissive="#34bbdf" emissiveIntensity={0.35} /></mesh>)}
          <mesh position={[0, 0.14, 0.27]}><boxGeometry args={[0.14, 0.28, 0.03]} /><meshStandardMaterial color="#9878e8" /></mesh>
        </group>
      )}
      {id === "innovation" && (
        <group position={[0, 0.67, 0]}>
          <mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.33, 0.42, 0.4, 7]} /><meshStandardMaterial color="#fff1df" /></mesh>
          <mesh position={[0, 0.49, 0]}><coneGeometry args={[0.34, 0.3, 7]} /><meshStandardMaterial color="#ff6f94" /></mesh>
          <mesh position={[0, 0.84, 0]}><octahedronGeometry args={[0.13, 0]} /><meshStandardMaterial color="#ffe884" emissive="#ffb24d" emissiveIntensity={1.2} /></mesh>
          <mesh position={[0, 0.19, 0.42]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.18, 0.045, 8, 24]} /><meshStandardMaterial color="#5fe4ff" emissive="#35caff" emissiveIntensity={0.5} /></mesh>
        </group>
      )}
      {id === "growth" && (
        <group position={[0, 0.64, 0]}>
          <mesh position={[0, 0.25, 0]} castShadow><cylinderGeometry args={[0.3, 0.4, 0.52, 8]} /><meshStandardMaterial color="#f9f0cf" /></mesh>
          <mesh position={[0, 0.57, 0]}><coneGeometry args={[0.48, 0.27, 8]} /><meshStandardMaterial color="#f3a5cc" /></mesh>
          <mesh position={[0, 0.9, 0]}><sphereGeometry args={[0.12, 12, 12]} /><meshStandardMaterial color="#fff0a1" emissive="#ffc84e" emissiveIntensity={0.8} /></mesh>
        </group>
      )}
      {id === "ai" && (
        <group position={[0, 0.68, 0]}>
          <mesh position={[0, 0.27, 0]} castShadow><boxGeometry args={[0.55, 0.5, 0.5]} /><meshStandardMaterial color="#e5f7ff" metalness={0.15} roughness={0.32} /></mesh>
          <mesh position={[0, 0.3, 0.27]}><boxGeometry args={[0.38, 0.23, 0.04]} /><meshStandardMaterial color="#17374f" emissive="#143f62" emissiveIntensity={0.3} /></mesh>
          <mesh position={[-0.095, 0.31, 0.3]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#59f6f0" emissive="#29e3ff" emissiveIntensity={1.5} /></mesh>
          <mesh position={[0.095, 0.31, 0.3]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#59f6f0" emissive="#29e3ff" emissiveIntensity={1.5} /></mesh>
          <mesh position={[0, 0.68, 0]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#f9a0f4" emissive="#eb59e3" emissiveIntensity={1.5} /></mesh>
        </group>
      )}
      {id === "impact" && (
        <group position={[0, 0.65, 0]}>
          <mesh position={[0, 0.2, 0]} castShadow><boxGeometry args={[0.72, 0.42, 0.55]} /><meshStandardMaterial color="#f0f3d9" /></mesh>
          <mesh position={[0, 0.46, 0]}><coneGeometry args={[0.52, 0.26, 4]} /><meshStandardMaterial color="#4caf9c" /></mesh>
          <mesh position={[0, 0.18, 0.29]}><boxGeometry args={[0.12, 0.24, 0.025]} /><meshStandardMaterial color="#ffc77a" /></mesh>
          <mesh position={[-0.63, 0.21, -0.15]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 0.52, 8]} /><meshStandardMaterial color="#eaf7eb" /></mesh>
          <mesh position={[-0.63, 0.21, -0.15]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.018, 0.018, 0.75, 8]} /><meshStandardMaterial color="#eaf7eb" /></mesh>
          <mesh position={[0.55, 0.72, 0.28]}><sphereGeometry args={[0.13, 12, 12]} /><meshStandardMaterial color="#ffdf79" emissive="#ffc84e" emissiveIntensity={0.65} /></mesh>
        </group>
      )}
    </group>
  );
}

function NexusCore({ onSelect, reduceMotion }: { onSelect: () => void; reduceMotion: boolean }) {
  const core = useRef<THREE.Group>(null);
  const portal = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }, delta) => {
    if (!core.current) return;
    if (!reduceMotion) {
      core.current.rotation.y += delta * 0.28;
      core.current.position.y = 0.74 + Math.sin(clock.elapsedTime * 1.3) * 0.06;
    }
    if (portal.current) portal.current.scale.setScalar(hovered ? 1.1 : 1);
  });

  return (
    <group
      ref={core}
      position={[0, 0.74, -0.12]}
      onClick={(event) => { event.stopPropagation(); onSelect(); }}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = "auto"; }}
    >
      <mesh ref={portal}>
        <torusGeometry args={[0.59, 0.045, 12, 48]} />
        <meshStandardMaterial color="#86f8eb" emissive="#31ccef" emissiveIntensity={hovered ? 2.1 : 1.25} metalness={0.35} roughness={0.2} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.43, 0.018, 8, 48]} />
        <meshBasicMaterial color="#d3a4ff" />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.25, 1]} />
        <meshStandardMaterial color="#91efff" emissive="#47aaff" emissiveIntensity={1.7} metalness={0.28} roughness={0.18} />
      </mesh>
      <mesh position={[0, -0.36, 0]}>
        <cylinderGeometry args={[0.34, 0.5, 0.2, 8]} />
        <meshStandardMaterial color="#5456a8" emissive="#3947a8" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function WorldConnections({ reduceMotion }: { reduceMotion: boolean }) {
  const paths = useMemo(() => {
    const center = new THREE.Vector3(0, 0.65, -0.12);
    return (Object.keys(islandPositions) as WorldId[]).map((id, index) => {
      const position = islandPositions[id];
      const destination = new THREE.Vector3(position[0], position[1] + 0.62, position[2]);
      const middle = center.clone().lerp(destination, 0.5);
      middle.y += index % 2 === 0 ? 0.28 : 0.42;
      return {
        id,
        geometry: new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(center, middle, destination), 28, 0.012, 5, false),
        color: islandColors[id].glow,
      };
    });
  }, []);

  return (
    <group>
      {paths.map(({ id, geometry, color }) => (
        <mesh key={id} geometry={geometry}>
          <meshBasicMaterial color={color} transparent opacity={reduceMotion ? 0.45 : 0.65} />
        </mesh>
      ))}
    </group>
  );
}

export function NexMascotModel({ emotion, reduceMotion }: { emotion: NexEmotion; reduceMotion: boolean }) {
  const robot = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const leftArm = useRef<THREE.Mesh>(null);
  const rightArm = useRef<THREE.Mesh>(null);
  const eyes = useRef<THREE.Group[]>([]);
  const scanner = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (robot.current && !reduceMotion) {
      const bounce = emotion === "celebrating" ? Math.abs(Math.sin(time * 7)) * 0.2 : Math.sin(time * 1.8) * 0.055;
      robot.current.position.y = -0.48 + bounce;
      robot.current.rotation.y = Math.sin(time * 0.65) * 0.12;
      robot.current.rotation.z = emotion === "thinking" ? 0.12 : Math.sin(time * 1.2) * 0.035;
      if (leftArm.current) leftArm.current.rotation.z = emotion === "thinking" ? 0.72 : emotion === "celebrating" ? 0.9 : 0.15;
      if (rightArm.current) {
        rightArm.current.rotation.z = emotion === "waving"
          ? -0.78 + Math.sin(time * 9) * 0.34
          : emotion === "celebrating" ? -0.9 : -0.15;
      }
    }
    if (mouth.current) {
      mouth.current.scale.y = emotion === "speaking"
        ? reduceMotion ? 1.2 : 0.6 + Math.abs(Math.sin(time * 14)) * 1.8
        : 1;
    }
    eyes.current.forEach((eye) => {
      eye.scale.y = emotion === "sleeping" ? 0.14 : emotion === "surprised" ? 1.45 : 1;
    });
    if (scanner.current) {
      scanner.current.visible = emotion === "scanning";
      scanner.current.position.y = 0.34 + (reduceMotion ? 0 : Math.sin(time * 5) * 0.16);
    }
  });

  const faceGeometry = useMemo(() => {
    if (emotion === "surprised") return new THREE.TorusGeometry(0.055, 0.012, 8, 24);
    const points = [
      new THREE.Vector3(-0.085, emotion === "thinking" ? 0 : -0.012, 0),
      new THREE.Vector3(-0.045, emotion === "thinking" ? 0 : -0.045, 0),
      new THREE.Vector3(0, emotion === "thinking" ? 0 : -0.055, 0),
      new THREE.Vector3(0.045, emotion === "thinking" ? 0 : -0.045, 0),
      new THREE.Vector3(0.085, emotion === "thinking" ? 0 : -0.012, 0),
    ];
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 12, 0.012, 5, false);
  }, [emotion]);

  return (
    <group ref={robot} position={[0, -0.48, 0]} scale={0.9}>
      <Float speed={reduceMotion ? 0 : 2} rotationIntensity={reduceMotion ? 0 : 0.06} floatIntensity={reduceMotion ? 0 : 0.12}>
        <mesh position={[0, -0.12, 0]} scale={[0.34, 0.31, 0.3]} castShadow>
          <sphereGeometry args={[1, 28, 24]} />
          <meshStandardMaterial color="#f7f5f0" metalness={0.12} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.33, 0]} scale={[0.46, 0.39, 0.37]} castShadow>
          <sphereGeometry args={[1, 32, 28]} />
          <meshStandardMaterial color="#f8f6f2" metalness={0.14} roughness={0.23} />
        </mesh>
        <mesh position={[0, 0.34, 0.326]} scale={[0.365, 0.255, 0.12]}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial color="#080f1c" metalness={0.25} roughness={0.16} />
        </mesh>

        {[-0.145, 0.145].map((x, index) => (
          <group key={x} ref={(eye) => { if (eye) eyes.current[index] = eye; }} position={[x, 0.39, 0.425]}>
            <mesh scale={[1, 0.75, 0.65]}>
              <sphereGeometry args={[0.058, 18, 14]} />
              <meshStandardMaterial color="#65edff" emissive="#44dfff" emissiveIntensity={1.5} />
            </mesh>
          </group>
        ))}
        <mesh ref={mouth} position={[0, 0.235, 0.435]} geometry={faceGeometry}>
          <meshBasicMaterial color="#63edff" />
        </mesh>
        <mesh ref={scanner} position={[0, 0.34, 0.444]} visible={false}>
          <boxGeometry args={[0.43, 0.018, 0.01]} />
          <meshBasicMaterial color="#8ffff1" transparent opacity={0.9} />
        </mesh>

        <mesh position={[-0.445, 0.31, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.07, 24]} />
          <meshStandardMaterial color="#c7c9ca" metalness={0.32} roughness={0.3} />
        </mesh>
        <mesh position={[-0.485, 0.31, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <torusGeometry args={[0.084, 0.016, 8, 24]} />
          <meshStandardMaterial color="#40dcff" emissive="#25bfff" emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[-0.493, 0.31, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.018, 20]} />
          <meshStandardMaterial color="#202c39" metalness={0.2} roughness={0.35} />
        </mesh>
        <mesh position={[-0.506, 0.31, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <torusGeometry args={[0.027, 0.008, 6, 20]} />
          <meshStandardMaterial color="#55ddff" emissive="#36c8ff" emissiveIntensity={0.8} />
        </mesh>

        <mesh position={[0, 0.77, 0]} rotation={[0, 0, -0.12]}>
          <cylinderGeometry args={[0.018, 0.026, 0.16, 10]} />
          <meshStandardMaterial color="#525b65" metalness={0.45} roughness={0.25} />
        </mesh>
        <mesh position={[-0.018, 0.87, 0]}>
          <sphereGeometry args={[0.07, 16, 14]} />
          <meshStandardMaterial color="#42baff" emissive="#168dff" emissiveIntensity={1.1} metalness={0.2} roughness={0.22} />
        </mesh>

        <mesh position={[0, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.34, 0.085, 12, 36]} />
          <meshStandardMaterial color="#1675d1" metalness={0.08} roughness={0.38} />
        </mesh>
        <mesh position={[0, -0.13, 0.29]} rotation={[0.08, 0, -0.04]}>
          <boxGeometry args={[0.16, 0.3, 0.07]} />
          <meshStandardMaterial color="#1675d1" metalness={0.08} roughness={0.4} />
        </mesh>
        {[-0.055, -0.018, 0.019, 0.056].map((x) => (
          <mesh key={x} position={[x, -0.29, 0.33]}>
            <boxGeometry args={[0.012, 0.045, 0.025]} />
            <meshStandardMaterial color="#a9d8ff" roughness={0.55} />
          </mesh>
        ))}
        <mesh position={[0.2, -0.16, 0.305]} rotation={[0.1, 0.6, 0.1]}>
          <boxGeometry args={[0.11, 0.11, 0.11]} />
          <meshStandardMaterial color="#238be7" metalness={0.08} roughness={0.35} />
        </mesh>

        {[-0.29, 0.29].map((x) => (
          <group key={x} position={[x, -0.34, 0.07]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.145, 0.145, 0.12, 24]} />
              <meshStandardMaterial color="#252a30" metalness={0.2} roughness={0.72} />
            </mesh>
            <mesh position={[0, 0, 0.066]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.072, 0.072, 0.014, 20]} />
              <meshStandardMaterial color="#3b637b" metalness={0.35} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.076]}>
              <torusGeometry args={[0.045, 0.009, 6, 20]} />
              <meshStandardMaterial color="#4fcfff" emissive="#138de4" emissiveIntensity={0.55} />
            </mesh>
          </group>
        ))}

        <mesh ref={leftArm} position={[-0.37, 0.03, 0]} rotation={[0, 0, emotion === "thinking" ? 0.72 : emotion === "celebrating" ? 0.9 : 0.15]}>
          <capsuleGeometry args={[0.085, 0.22, 5, 10]} />
          <meshStandardMaterial color="#ecebe7" metalness={0.12} roughness={0.3} />
        </mesh>
        <mesh ref={rightArm} position={[0.37, 0.03, 0]} rotation={[0, 0, emotion === "waving" ? -0.78 : emotion === "celebrating" ? -0.9 : -0.15]}>
          <capsuleGeometry args={[0.085, 0.22, 5, 10]} />
          <meshStandardMaterial color="#ecebe7" metalness={0.12} roughness={0.3} />
        </mesh>
        <mesh position={[-0.43, -0.12, 0.04]}>
          <sphereGeometry args={[0.09, 14, 12]} />
          <meshStandardMaterial color="#f3f1ec" metalness={0.08} roughness={0.3} />
        </mesh>
        <mesh position={[0.43, -0.12, 0.04]}>
          <sphereGeometry args={[0.09, 14, 12]} />
          <meshStandardMaterial color="#f3f1ec" metalness={0.08} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

function CloudPuffs({ position, scale = 1, reduceMotion }: { position: [number, number, number]; scale?: number; reduceMotion: boolean }) {
  const cloud = useRef<THREE.Group>(null);
  const phase = position[0] * 0.4 + position[2];
  useFrame(({ clock }) => {
    if (cloud.current && !reduceMotion) cloud.current.position.x = position[0] + Math.sin(clock.elapsedTime * 0.18 + phase) * 0.22;
  });

  return (
    <group ref={cloud} position={position} scale={scale}>
      {[
        { position: [-0.28, 0, 0] as [number, number, number], scale: [0.46, 0.2, 0.24] as [number, number, number] },
        { position: [0, 0.1, 0] as [number, number, number], scale: [0.38, 0.27, 0.25] as [number, number, number] },
        { position: [0.31, 0.01, 0] as [number, number, number], scale: [0.43, 0.19, 0.24] as [number, number, number] },
      ].map((puff, index) => (
        <mesh key={index} position={puff.position} scale={puff.scale}>
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color={index === 1 ? "#fff3f0" : "#c8eaff"} transparent opacity={0.62} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function WorldScene({ selected, focusRequest, zoomRequest, resetRequest, cinematic, onSelect, reduceMotion }: {
  selected: WorldId;
  focusRequest: number;
  zoomRequest: number;
  resetRequest: number;
  cinematic: boolean;
  onSelect: (id: WorldId) => void;
  reduceMotion: boolean;
}) {
  const world = useRef<THREE.Group>(null);
  const controls = useRef<OrbitControlsImpl>(null);
  const previousSelected = useRef(selected);
  const previousFocusRequest = useRef(focusRequest);
  const previousZoomRequest = useRef(zoomRequest);
  const previousResetRequest = useRef(resetRequest);
  const desiredTarget = useRef(new THREE.Vector3(0, 0.45, 0));
  const desiredCamera = useRef(new THREE.Vector3(0, 4.4, 7.5));
  const cameraAnimating = useRef(false);
  const { size: { width }, camera } = useThree();
  useFrame(({ clock }, delta) => {
    if (world.current && !reduceMotion) world.current.rotation.y = Math.sin(clock.elapsedTime * 0.15) * 0.035;
    if (previousZoomRequest.current !== zoomRequest) {
      controls.current?.[zoomRequest > previousZoomRequest.current ? "dollyIn" : "dollyOut"]();
      controls.current?.update();
      previousZoomRequest.current = zoomRequest;
    }
    if (previousResetRequest.current !== resetRequest) {
      previousResetRequest.current = resetRequest;
      desiredTarget.current.set(0, 0.45, 0);
      desiredCamera.current.set(0, 4.4, 7.5);
      if (reduceMotion && controls.current) {
        camera.position.copy(desiredCamera.current);
        controls.current.target.copy(desiredTarget.current);
        controls.current.update();
      } else {
        cameraAnimating.current = true;
      }
    }
    if (previousSelected.current !== selected || previousFocusRequest.current !== focusRequest) {
      previousSelected.current = selected;
      previousFocusRequest.current = focusRequest;
      const [x, y, z] = islandPositions[selected];
      desiredTarget.current.set(x, y + 0.55, z);
      desiredCamera.current.set(x, y + 3.1, z + 6.1);
      if (reduceMotion && controls.current) {
        camera.position.copy(desiredCamera.current);
        controls.current.target.copy(desiredTarget.current);
        controls.current.update();
      } else {
        cameraAnimating.current = true;
      }
    }
    if (cameraAnimating.current && controls.current) {
      const easing = 1 - Math.exp(-delta * 2.7);
      camera.position.lerp(desiredCamera.current, easing);
      controls.current.target.lerp(desiredTarget.current, easing);
      controls.current.update();
      if (camera.position.distanceTo(desiredCamera.current) < 0.025 && controls.current.target.distanceTo(desiredTarget.current) < 0.025) {
        camera.position.copy(desiredCamera.current);
        controls.current.target.copy(desiredTarget.current);
        controls.current.update();
        cameraAnimating.current = false;
      }
    }
  });

  return (
    <>
      <color attach="background" args={["#17294f"]} />
      <fog attach="fog" args={["#17294f", 10, 24]} />
      <ambientLight intensity={1.35} />
      <directionalLight position={[4, 7, 5]} intensity={3} color="#fff0c8" castShadow />
      <pointLight position={[-4, 3, 2]} intensity={18} color="#5ce5ff" />
      <pointLight position={[4, 2, -3]} intensity={14} color="#ff78ce" />
      <Sparkles count={reduceMotion ? 0 : width < 620 ? 55 : 110} scale={[10, 4, 8]} size={2.2} speed={0.25} color="#fff4cf" opacity={0.72} />
      <Float speed={reduceMotion ? 0 : 0.45} floatIntensity={reduceMotion ? 0 : 0.08}><CloudPuffs position={[-3.9, 1.55, -1.7]} scale={1.2} reduceMotion={reduceMotion} /></Float>
      <Float speed={reduceMotion ? 0 : 0.38} floatIntensity={reduceMotion ? 0 : 0.06}><CloudPuffs position={[3.9, 1.9, -1.8]} scale={1.05} reduceMotion={reduceMotion} /></Float>
      <Float speed={reduceMotion ? 0 : 0.32} floatIntensity={reduceMotion ? 0 : 0.04}><CloudPuffs position={[0.2, 2.35, -2.5]} scale={0.8} reduceMotion={reduceMotion} /></Float>
      <group ref={world}>
        <mesh position={[0, -1.02, -1]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[5.6, 48]} />
          <meshBasicMaterial color="#203866" transparent opacity={0.3} />
        </mesh>
        <WorldConnections reduceMotion={reduceMotion} />
        <NexusCore onSelect={() => onSelect("ai")} reduceMotion={reduceMotion} />
        <group position={[0, 1.6, 1.45]} scale={0.78}>
          <NexMascotModel emotion="waving" reduceMotion={reduceMotion} />
        </group>
        {(Object.keys(islandPositions) as WorldId[]).map((id) => (
          <Island key={id} id={id} position={islandPositions[id]} selected={selected === id} onSelect={onSelect} reduceMotion={reduceMotion} />
        ))}
      </group>
      <OrbitControls
        ref={controls}
        enablePan={false}
        enableRotate={!reduceMotion}
        enableDamping
        dampingFactor={0.08}
        autoRotate={cinematic && !reduceMotion}
        autoRotateSpeed={0.65}
        minDistance={5}
        maxDistance={9.5}
        minPolarAngle={Math.PI / 3.8}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0.45, 0]}
      />
    </>
  );
}

export default function NexusWorld({ selected, focusRequest, onSelect }: { selected: WorldId; focusRequest: number; onSelect: (id: WorldId) => void }) {
  const reduceMotion = useReducedMotion() ?? false;
  const canvasWrapper = useRef<HTMLDivElement>(null);
  const [cinematic, setCinematic] = useState(false);
  const [zoomRequest, setZoomRequest] = useState(0);
  const [resetRequest, setResetRequest] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");

  useEffect(() => {
    function syncFullscreen() {
      setIsFullscreen(document.fullscreenElement === canvasWrapper.current?.parentElement);
    }
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  async function toggleFullscreen() {
    const stage = canvasWrapper.current?.parentElement;
    if (!stage) return;
    setFullscreenError("");
    try {
      if (document.fullscreenElement === stage) await document.exitFullscreen();
      else await stage.requestFullscreen();
    } catch {
      setFullscreenError("Fullscreen is unavailable in this browser.");
    }
  }

  return (
    <div className="nexus-world-canvas" ref={canvasWrapper}>
      <Canvas dpr={[1, 1.4]} camera={{ position: [0, 4.4, 7.5], fov: 43 }} gl={{ antialias: false, alpha: false, powerPreference: "low-power" }}>
        <WorldScene selected={selected} focusRequest={focusRequest} zoomRequest={zoomRequest} resetRequest={resetRequest} cinematic={cinematic} onSelect={onSelect} reduceMotion={reduceMotion} />
      </Canvas>
      <div className="world-camera-controls" role="group" aria-label="3D camera controls">
        <button type="button" onClick={() => setZoomRequest((current) => current + 1)} aria-label="Zoom in" title="Zoom in"><ZoomIn size={15} /></button>
        <button type="button" onClick={() => setZoomRequest((current) => current - 1)} aria-label="Zoom out" title="Zoom out"><ZoomOut size={15} /></button>
        <button type="button" onClick={() => setResetRequest((current) => current + 1)} aria-label="Reset camera to overview" title="Reset camera to overview"><RotateCcw size={15} /></button>
        <button
          type="button"
          className={cinematic ? "is-active" : ""}
          onClick={() => setCinematic((current) => !current)}
          aria-label={cinematic ? "Stop cinematic orbit" : "Start cinematic orbit"}
          aria-pressed={cinematic}
          title={reduceMotion ? "Cinematic orbit unavailable with reduced motion" : "Cinematic orbit"}
          disabled={reduceMotion}
        >
          <Scan size={15} />
        </button>
        <button type="button" onClick={() => void toggleFullscreen()} aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"} title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
        {fullscreenError && <span className="world-camera-error" role="status">{fullscreenError}</span>}
      </div>
    </div>
  );
}
