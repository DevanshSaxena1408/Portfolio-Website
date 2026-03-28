'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCityContext } from '@/context/CityContext';

/* ═══════════════════════════════════════════════════
   SKY + LIGHTING — Warm daylight / soft moonlight
   ═══════════════════════════════════════════════════ */
export function CityEnvironment() {
  const { mode } = useCityContext();
  const isNight = mode === 'night';

  return (
    <>
      {/* Sky color */}
      <color attach="background" args={[isNight ? '#0a1628' : '#87CEEB']} />
      <fog attach="fog" args={[isNight ? '#0a1628' : '#b0d4f1', 30, 80]} />

      {/* Sun / Moon directional light */}
      <directionalLight
        position={isNight ? [-10, 15, -5] : [15, 25, 10]}
        intensity={isNight ? 0.3 : 1.8}
        color={isNight ? '#4466aa' : '#fff5e6'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />

      {/* Ambient fill */}
      <ambientLight intensity={isNight ? 0.15 : 0.5} color={isNight ? '#334466' : '#e8f0ff'} />

      {/* Hemisphere sky-ground light */}
      <hemisphereLight
        args={[
          isNight ? '#1a2a4a' : '#87CEEB',
          isNight ? '#0a0a14' : '#4a7a3a',
          isNight ? 0.2 : 0.6,
        ]}
      />
    </>
  );
}

/* ═══════════════════════════════════════════════════
   GROUND — Green grass + asphalt roads
   ═══════════════════════════════════════════════════ */
export function CityGround() {
  const { mode } = useCityContext();
  const isNight = mode === 'night';

  return (
    <group>
      {/* Main grass ground */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.02} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color={isNight ? '#1a2a1a' : '#4a8a3a'}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* ═══ ROADS ═══ */}
      {/* Main horizontal road */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]}>
        <planeGeometry args={[60, 3]} />
        <meshStandardMaterial color={isNight ? '#1a1a22' : '#3a3a3a'} roughness={0.8} />
      </mesh>
      {/* Main vertical road */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]} rotation-z={Math.PI / 2}>
        <planeGeometry args={[60, 3]} />
        <meshStandardMaterial color={isNight ? '#1a1a22' : '#3a3a3a'} roughness={0.8} />
      </mesh>

      {/* Road lane markings - horizontal */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={`lh-${i}`} rotation-x={-Math.PI / 2} position={[-28 + i * 3, 0.02, 0]}>
          <planeGeometry args={[1.5, 0.08]} />
          <meshBasicMaterial color={isNight ? '#555555' : '#eeeeee'} />
        </mesh>
      ))}
      {/* Road lane markings - vertical */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={`lv-${i}`} rotation-x={-Math.PI / 2} position={[0, 0.02, -28 + i * 3]} rotation-z={Math.PI / 2}>
          <planeGeometry args={[1.5, 0.08]} />
          <meshBasicMaterial color={isNight ? '#555555' : '#eeeeee'} />
        </mesh>
      ))}

      {/* Sidewalks along horizontal road */}
      {[-1, 1].map(side => (
        <mesh key={`sh-${side}`} rotation-x={-Math.PI / 2} position={[0, 0.015, side * 1.8]}>
          <planeGeometry args={[60, 0.6]} />
          <meshStandardMaterial color={isNight ? '#2a2a30' : '#b0b0a8'} roughness={0.7} />
        </mesh>
      ))}
      {/* Sidewalks along vertical road */}
      {[-1, 1].map(side => (
        <mesh key={`sv-${side}`} rotation-x={-Math.PI / 2} position={[side * 1.8, 0.015, 0]} rotation-z={Math.PI / 2}>
          <planeGeometry args={[60, 0.6]} />
          <meshStandardMaterial color={isNight ? '#2a2a30' : '#b0b0a8'} roughness={0.7} />
        </mesh>
      ))}

      {/* Intersection center */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.012, 0]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshStandardMaterial color={isNight ? '#1e1e28' : '#444444'} roughness={0.8} />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   TREES — Simple low-poly trees
   ═══════════════════════════════════════════════════ */
function Tree({ position }: { position: [number, number, number] }) {
  const { mode } = useCityContext();
  const isNight = mode === 'night';
  const trunkColor = isNight ? '#3a2a1a' : '#6b4226';
  const leavesColor = isNight ? '#1a3a1a' : '#2d8a2d';

  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position-y={0.4} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 6]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      {/* Canopy */}
      <mesh position-y={1.1} castShadow>
        <sphereGeometry args={[0.5, 8, 6]} />
        <meshStandardMaterial color={leavesColor} roughness={0.8} />
      </mesh>
    </group>
  );
}

export function CityTrees() {
  const treePositions = useMemo<[number, number, number][]>(() => {
    const positions: [number, number, number][] = [];
    // Trees along roads
    for (let x = -25; x <= 25; x += 4) {
      if (Math.abs(x) < 2) continue; // skip intersection
      positions.push([x, 0, 2.5]);
      positions.push([x, 0, -2.5]);
    }
    for (let z = -25; z <= 25; z += 4) {
      if (Math.abs(z) < 2) continue;
      positions.push([2.5, 0, z]);
      positions.push([-2.5, 0, z]);
    }
    // Park trees (scattered around buildings)
    const parkTrees: [number, number, number][] = [
      [-4, 0, -7], [4, 0, -7], [-4, 0, 6], [5, 0, 6],
      [-12, 0, -8], [12, 0, -8], [-12, 0, 8], [12, 0, 8],
      [-6, 0, 12], [6, 0, 12], [-6, 0, -12], [6, 0, -12],
    ];
    return [...positions, ...parkTrees];
  }, []);

  return (
    <group>
      {treePositions.map((pos, i) => <Tree key={i} position={pos} />)}
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   CARS — Animated vehicles on roads
   ═══════════════════════════════════════════════════ */
function Car({ startPos, direction, speed, color }: {
  startPos: [number, number, number];
  direction: 'x' | 'z';
  speed: number;
  color: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const { mode } = useCityContext();
  const isNight = mode === 'night';

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    if (direction === 'x') {
      ref.current.position.x = ((t + startPos[0] + 30) % 60) - 30;
      ref.current.position.z = startPos[2];
      ref.current.rotation.y = speed > 0 ? 0 : Math.PI;
    } else {
      ref.current.position.z = ((t + startPos[2] + 30) % 60) - 30;
      ref.current.position.x = startPos[0];
      ref.current.rotation.y = speed > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
  });

  return (
    <group ref={ref} position={startPos}>
      {/* Car body */}
      <mesh position-y={0.15} castShadow>
        <boxGeometry args={[0.8, 0.22, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Car cabin */}
      <mesh position={[0, 0.32, 0]} castShadow>
        <boxGeometry args={[0.45, 0.18, 0.36]} />
        <meshStandardMaterial color={isNight ? '#1a2a3a' : '#88bbdd'} roughness={0.1} metalness={0.8} transparent opacity={0.7} />
      </mesh>
      {/* Headlights */}
      {isNight && (
        <>
          <mesh position={[0.42, 0.15, 0.12]}>
            <sphereGeometry args={[0.03, 4, 4]} />
            <meshBasicMaterial color="#ffffaa" />
          </mesh>
          <mesh position={[0.42, 0.15, -0.12]}>
            <sphereGeometry args={[0.03, 4, 4]} />
            <meshBasicMaterial color="#ffffaa" />
          </mesh>
        </>
      )}
    </group>
  );
}

export function Cars() {
  const carData = useMemo(() => [
    { startPos: [-20, 0, 0.7] as [number, number, number], direction: 'x' as const, speed: 1.8, color: '#cc3333' },
    { startPos: [10, 0, -0.7] as [number, number, number], direction: 'x' as const, speed: -2.2, color: '#3366bb' },
    { startPos: [-5, 0, 0.7] as [number, number, number], direction: 'x' as const, speed: 1.5, color: '#eeeeee' },
    { startPos: [0.7, 0, -15] as [number, number, number], direction: 'z' as const, speed: 1.6, color: '#333333' },
    { startPos: [-0.7, 0, 5] as [number, number, number], direction: 'z' as const, speed: -2.0, color: '#cc8833' },
    { startPos: [0.7, 0, 20] as [number, number, number], direction: 'z' as const, speed: 1.3, color: '#44aa44' },
  ], []);

  return (
    <group>
      {carData.map((car, i) => <Car key={i} {...car} />)}
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   PEOPLE — Animated walking figures
   ═══════════════════════════════════════════════════ */
function Person({ startPos, direction, speed, bodyColor, headColor }: {
  startPos: [number, number, number];
  direction: 'x' | 'z';
  speed: number;
  bodyColor: string;
  headColor: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    if (direction === 'x') {
      ref.current.position.x = ((t + startPos[0] + 20) % 40) - 20;
      ref.current.position.z = startPos[2];
    } else {
      ref.current.position.z = ((t + startPos[2] + 20) % 40) - 20;
      ref.current.position.x = startPos[0];
    }
    // Subtle walking bob
    ref.current.position.y = Math.abs(Math.sin(t * 4)) * 0.02;
  });

  return (
    <group ref={ref} position={startPos}>
      {/* Body */}
      <mesh position-y={0.22}>
        <capsuleGeometry args={[0.06, 0.22, 4, 6]} />
        <meshStandardMaterial color={bodyColor} roughness={0.7} />
      </mesh>
      {/* Head */}
      <mesh position-y={0.45}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color={headColor} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function People() {
  const peopleData = useMemo(() => [
    { startPos: [-8, 0, 2.2] as [number, number, number], direction: 'x' as const, speed: 0.5, bodyColor: '#2255aa', headColor: '#e8c4a0' },
    { startPos: [5, 0, -2.2] as [number, number, number], direction: 'x' as const, speed: -0.4, bodyColor: '#aa3344', headColor: '#d4a880' },
    { startPos: [2.2, 0, -6] as [number, number, number], direction: 'z' as const, speed: 0.45, bodyColor: '#3a3a3a', headColor: '#e8c4a0' },
    { startPos: [-2.2, 0, 8] as [number, number, number], direction: 'z' as const, speed: -0.55, bodyColor: '#448844', headColor: '#d4a880' },
    { startPos: [12, 0, 2.2] as [number, number, number], direction: 'x' as const, speed: 0.35, bodyColor: '#6644aa', headColor: '#e8c4a0' },
    { startPos: [-2.2, 0, -10] as [number, number, number], direction: 'z' as const, speed: 0.6, bodyColor: '#aa6622', headColor: '#d4a880' },
    { startPos: [2.2, 0, 14] as [number, number, number], direction: 'z' as const, speed: -0.3, bodyColor: '#225577', headColor: '#e8c4a0' },
    { startPos: [-15, 0, -2.2] as [number, number, number], direction: 'x' as const, speed: 0.42, bodyColor: '#cc5555', headColor: '#d4a880' },
  ], []);

  return (
    <group>
      {peopleData.map((p, i) => <Person key={i} {...p} />)}
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   STREET LAMPS — Modern lamp posts
   ═══════════════════════════════════════════════════ */
export function StreetLamps() {
  const { mode } = useCityContext();
  const isNight = mode === 'night';

  const lampPositions = useMemo<[number, number, number][]>(() => {
    const positions: [number, number, number][] = [];
    for (let x = -24; x <= 24; x += 6) {
      if (Math.abs(x) < 3) continue;
      positions.push([x, 0, 2.3]);
      positions.push([x, 0, -2.3]);
    }
    return positions;
  }, []);

  return (
    <group>
      {lampPositions.map((pos, i) => (
        <group key={i} position={pos}>
          {/* Pole */}
          <mesh position-y={1.2}>
            <cylinderGeometry args={[0.03, 0.04, 2.4, 6]} />
            <meshStandardMaterial color="#666666" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Lamp head */}
          <mesh position-y={2.4}>
            <boxGeometry args={[0.15, 0.06, 0.15]} />
            <meshStandardMaterial
              color={isNight ? '#ffffcc' : '#999999'}
              emissive={isNight ? '#ffeeaa' : '#000000'}
              emissiveIntensity={isNight ? 1 : 0}
            />
          </mesh>
          {/* Light */}
          {isNight && (
            <pointLight position={[0, 2.3, 0]} color="#ffeedd" intensity={0.8} distance={5} />
          )}
        </group>
      ))}
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   DATA STREAMS — Subtle tech connections
   ═══════════════════════════════════════════════════ */
export function DataStreams() {
  return null; // Removed for clean corporate look
}

export function CityParticles() {
  return null; // Removed for clean corporate look
}

export function Drones() {
  return null; // Removed for clean corporate look
}
