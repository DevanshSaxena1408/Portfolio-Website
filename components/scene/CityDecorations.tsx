'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCityContext } from '@/context/CityContext';

/* ═══════════════════════════════════════════════════
   BACKGROUND BUILDINGS — Clean corporate skyline
   ═══════════════════════════════════════════════════ */
interface BgBuilding {
  position: [number, number, number];
  width: number;
  height: number;
  depth: number;
  color: string;
}

function generateBgBuildings(): BgBuilding[] {
  const buildings: BgBuilding[] = [];
  const colors = ['#c8c8cc', '#d0d0d4', '#b8b8bc', '#d8d8dc', '#c0c0c8', '#e0ddd8'];

  const zones = [
    { cx: -20, cz: -15, count: 7 },
    { cx: 20, cz: -15, count: 6 },
    { cx: -20, cz: 15, count: 5 },
    { cx: 20, cz: 15, count: 6 },
    { cx: 0, cz: -22, count: 5 },
    { cx: 0, cz: 22, count: 4 },
    { cx: -28, cz: 0, count: 5 },
    { cx: 28, cz: 0, count: 5 },
    { cx: -30, cz: -20, count: 3 },
    { cx: 30, cz: -20, count: 3 },
    { cx: -30, cz: 20, count: 3 },
    { cx: 30, cz: 20, count: 3 },
  ];

  zones.forEach(zone => {
    for (let i = 0; i < zone.count; i++) {
      const w = 1 + Math.random() * 1.8;
      const h = 2 + Math.random() * 6;
      const d = 1 + Math.random() * 1.8;
      const x = zone.cx + (Math.random() - 0.5) * 10;
      const z = zone.cz + (Math.random() - 0.5) * 10;
      buildings.push({
        position: [x, h / 2, z],
        width: w, height: h, depth: d,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  });

  return buildings;
}

export function BackgroundBuildings() {
  const { mode } = useCityContext();
  const isNight = mode === 'night';
  const buildings = useMemo(() => generateBgBuildings(), []);

  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={i} position={b.position} castShadow>
          <boxGeometry args={[b.width, b.height, b.depth]} />
          <meshStandardMaterial
            color={isNight ? '#1a2030' : b.color}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Night windows on background buildings */}
      {isNight && buildings.slice(0, 15).map((b, bi) => {
        const windowCount = Math.floor(b.height * 1.2);
        return Array.from({ length: windowCount }).map((_, wi) => {
          if (Math.random() < 0.5) return null;
          const y = b.position[1] - b.height / 2 + (wi + 0.5) * (b.height / windowCount);
          const x = b.position[0] + (Math.random() - 0.5) * b.width * 0.5;
          return (
            <mesh key={`bw-${bi}-${wi}`} position={[x, y, b.position[2] + b.depth / 2 + 0.01]}>
              <planeGeometry args={[0.14, 0.18]} />
              <meshBasicMaterial color="#ffeecc" transparent opacity={0.3 + Math.random() * 0.3} />
            </mesh>
          );
        });
      })}
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   CITY ENTRANCE SIGN
   ═══════════════════════════════════════════════════ */
export function CitySign() {
  const { mode } = useCityContext();
  const isNight = mode === 'night';

  return (
    <group position={[0, 0, 14]}>
      {/* Left pillar */}
      <mesh position={[-2.5, 1.2, 0]} castShadow>
        <boxGeometry args={[0.25, 2.4, 0.25]} />
        <meshStandardMaterial color={isNight ? '#333340' : '#888888'} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Right pillar */}
      <mesh position={[2.5, 1.2, 0]} castShadow>
        <boxGeometry args={[0.25, 2.4, 0.25]} />
        <meshStandardMaterial color={isNight ? '#333340' : '#888888'} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Top beam */}
      <mesh position={[0, 2.6, 0]} castShadow>
        <boxGeometry args={[5.5, 0.18, 0.25]} />
        <meshStandardMaterial color={isNight ? '#333340' : '#888888'} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Sign board */}
      <mesh position={[0, 2.6, 0.14]}>
        <planeGeometry args={[4, 0.5]} />
        <meshStandardMaterial
          color={isNight ? '#1a2a4a' : '#2255aa'}
          emissive={isNight ? '#2255aa' : '#000000'}
          emissiveIntensity={isNight ? 0.3 : 0}
        />
      </mesh>
    </group>
  );
}
