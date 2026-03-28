'use client';

import React, { useRef, useState, useMemo, useCallback } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useCityContext } from '@/context/CityContext';
import { BUILDINGS } from '@/data/portfolio';

/* ═══════════════════════════════════════════════════
   BUILDING LABEL — Clean professional style
   ═══════════════════════════════════════════════════ */
function BuildingLabel({ building, isHovered }: { building: typeof BUILDINGS[0]; isHovered: boolean }) {
  return (
    <Html
      position={[0, building.height + 0.8, 0]}
      center
      distanceFactor={16}
      zIndexRange={[50, 0]}
      style={{ pointerEvents: 'none' }}
    >
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
        transform: isHovered ? 'scale(1.1) translateY(-4px)' : 'scale(1)',
        transition: 'transform 0.3s ease',
      }}>
        <div style={{
          fontFamily: 'Outfit, Inter, sans-serif',
          fontSize: '11px', fontWeight: 700,
          color: isHovered ? '#ffffff' : '#2a3a5a',
          letterSpacing: '0.08em',
          textShadow: '0 1px 4px rgba(0,0,0,0.3)',
          whiteSpace: 'nowrap',
        }}>
          {building.name}
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '7px', color: isHovered ? 'rgba(255,255,255,0.8)' : 'rgba(80,100,140,0.8)',
          letterSpacing: '0.06em',
        }}>
          {building.subtitle}
        </div>
        {building.statBadge && (
          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '6px', color: '#ffffff',
            background: building.color,
            borderRadius: 6, padding: '1px 7px',
            marginTop: 1, fontWeight: 600, opacity: 0.85,
          }}>
            {building.statBadge}
          </div>
        )}
      </div>
    </Html>
  );
}

/* ═══════════════════════════════════════════════════
   HOVER TOOLTIP
   ═══════════════════════════════════════════════════ */
function HoverTooltip({ building }: { building: typeof BUILDINGS[0] }) {
  return (
    <Html position={[0, building.height + 1.6, 0]} center distanceFactor={14} zIndexRange={[100, 0]}>
      <div style={{
        background: 'rgba(255,255,255,0.95)',
        border: `2px solid ${building.color}`,
        borderRadius: 8, padding: '6px 14px',
        color: building.color, fontSize: '10px',
        fontFamily: 'Outfit, sans-serif', fontWeight: 600,
        letterSpacing: '0.06em', whiteSpace: 'nowrap',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        pointerEvents: 'none',
      }}>
        Click to Enter →
      </div>
    </Html>
  );
}

/* ═══════════════════════════════════════════════════
   GLASS WINDOWS GRID
   ═══════════════════════════════════════════════════ */
function GlassWindows({ width, height, depth, rows, cols, color }: {
  width: number; height: number; depth: number;
  rows: number; cols: number; color: string;
}) {
  const { mode } = useCityContext();
  const isNight = mode === 'night';
  
  const windows = useMemo(() => {
    const els: React.ReactElement[] = [];
    const winH = (height * 0.8) / rows;
    const winW = (width * 0.7) / cols;
    
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const y = (r + 0.5) * winH + height * 0.1;
        const x = (c - (cols - 1) / 2) * winW;
        const lit = isNight ? Math.random() > 0.3 : false;
        
        // Front face
        els.push(
          <mesh key={`wf-${r}-${c}`} position={[x, y, depth / 2 + 0.01]}>
            <planeGeometry args={[winW * 0.7, winH * 0.6]} />
            <meshStandardMaterial
              color={lit ? '#ffeecc' : isNight ? '#1a2a4a' : '#a8cce8'}
              emissive={lit ? '#ffddaa' : '#000000'}
              emissiveIntensity={lit ? 0.5 : 0}
              metalness={isNight ? 0.3 : 0.9}
              roughness={isNight ? 0.5 : 0.05}
              transparent
              opacity={isNight ? (lit ? 0.9 : 0.5) : 0.6}
            />
          </mesh>
        );
        // Back face
        els.push(
          <mesh key={`wb-${r}-${c}`} position={[x, y, -depth / 2 - 0.01]} rotation-y={Math.PI}>
            <planeGeometry args={[winW * 0.7, winH * 0.6]} />
            <meshStandardMaterial
              color={lit ? '#ffeecc' : isNight ? '#1a2a4a' : '#a8cce8'}
              emissive={lit ? '#ffddaa' : '#000000'}
              emissiveIntensity={lit ? 0.3 : 0}
              metalness={isNight ? 0.3 : 0.9}
              roughness={isNight ? 0.5 : 0.05}
              transparent
              opacity={isNight ? (lit ? 0.8 : 0.4) : 0.5}
            />
          </mesh>
        );
      }
    }
    return els;
  }, [width, height, depth, rows, cols, color, isNight]);

  return <>{windows}</>;
}

/* ═══════════════════════════════════════════════════
   INDIVIDUAL BUILDING
   ═══════════════════════════════════════════════════ */
function Building({ building }: { building: typeof BUILDINGS[0] }) {
  const { mode, setActiveBuilding, setHoveredBuilding, hoveredBuilding, phase } = useCityContext();
  const isNight = mode === 'night';
  const isHovered = hoveredBuilding === building.id;
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // Subtle hover lift
    const targetY = isHovered ? 0.15 : 0;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.1;
  });

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (phase !== 'city') return;
    setActiveBuilding(building.id);
  }, [phase, setActiveBuilding, building.id]);

  const handlePointerEnter = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredBuilding(building.id);
    document.body.style.cursor = 'pointer';
  }, [setHoveredBuilding, building.id]);

  const handlePointerLeave = useCallback(() => {
    setHoveredBuilding(null);
    document.body.style.cursor = 'default';
  }, [setHoveredBuilding]);

  // Professional building colors
  const getBodyColor = () => {
    if (isNight) return '#1a2030';
    switch (building.id) {
      case 'hq': return '#e8e8ec';       // White glass tower
      case 'innovation': return '#dce0e8';  // Light gray
      case 'skills': return '#e0e8e4';      // Light green-gray
      case 'cloud': return '#e8e4dc';       // Warm beige
      case 'experience': return '#dce4ec';  // Light blue-gray
      case 'github': return '#e4e4e4';      // Neutral gray
      case 'contact': return '#e0e8e4';     // Light sage
      default: return '#e0e0e0';
    }
  };

  const bodyColor = getBodyColor();

  return (
    <group position={building.position}>
      <group
        ref={groupRef}
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {/* ════════ HQ TOWER — Tall glass corporate HQ ════════ */}
        {building.id === 'hq' && (
          <group>
            <mesh position-y={building.height / 2} castShadow receiveShadow>
              <boxGeometry args={[2.2, building.height, 2.2]} />
              <meshStandardMaterial color={bodyColor} metalness={0.7} roughness={0.15} />
            </mesh>
            {/* Rooftop helipad */}
            <mesh position-y={building.height + 0.05} rotation-x={-Math.PI / 2}>
              <circleGeometry args={[0.6, 16]} />
              <meshStandardMaterial color="#666" roughness={0.5} />
            </mesh>
            <mesh position-y={building.height + 0.06} rotation-x={-Math.PI / 2}>
              <ringGeometry args={[0.35, 0.45, 16]} />
              <meshStandardMaterial color="#cc3333" roughness={0.5} />
            </mesh>
            {/* Accent strip */}
            <mesh position={[0, building.height * 0.9, 1.11]}>
              <planeGeometry args={[2.0, 0.15]} />
              <meshStandardMaterial color={building.color} metalness={0.5} roughness={0.3} />
            </mesh>
            <GlassWindows width={2.2} height={building.height} depth={2.2} rows={8} cols={4} color={building.color} />
          </group>
        )}

        {/* ════════ INNOVATION CENTER — Wide modern office ════════ */}
        {building.id === 'innovation' && (
          <group>
            <mesh position-y={building.height / 2} castShadow receiveShadow>
              <boxGeometry args={[3, building.height, 2]} />
              <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
            </mesh>
            {/* Accent color panel */}
            <mesh position={[0, building.height * 0.75, 1.01]}>
              <planeGeometry args={[2.6, building.height * 0.2]} />
              <meshStandardMaterial color={building.color} metalness={0.4} roughness={0.3} />
            </mesh>
            <GlassWindows width={3} height={building.height} depth={2} rows={6} cols={5} color={building.color} />
          </group>
        )}

        {/* ════════ SKILLS LAB — Rounded tech lab ════════ */}
        {building.id === 'skills' && (
          <group>
            <mesh position-y={building.height / 2} castShadow receiveShadow>
              <cylinderGeometry args={[1.3, 1.4, building.height, 8]} />
              <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
            </mesh>
            {/* Glass dome */}
            <mesh position-y={building.height}>
              <sphereGeometry args={[1.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color={isNight ? '#2a3a4a' : '#b8d8f0'} metalness={0.9} roughness={0.05} transparent opacity={0.5} />
            </mesh>
            {/* Ring accent */}
            <mesh position-y={building.height * 0.5} rotation-x={-Math.PI / 2}>
              <ringGeometry args={[1.3, 1.45, 8]} />
              <meshStandardMaterial color={building.color} metalness={0.5} roughness={0.3} />
            </mesh>
          </group>
        )}

        {/* ════════ CLOUD HUB — Stacked modern modules ════════ */}
        {building.id === 'cloud' && (
          <group>
            {[0, 1, 2].map(floor => {
              const floorH = building.height / 3 - 0.12;
              const floorW = 2.3 - floor * 0.12;
              return (
                <mesh key={floor} position-y={floor * (building.height / 3) + (building.height / 6)} castShadow receiveShadow>
                  <boxGeometry args={[floorW, floorH, floorW]} />
                  <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
                </mesh>
              );
            })}
            {/* Satellite dish */}
            <mesh position={[0.6, building.height + 0.3, 0.6]} rotation-x={-0.3}>
              <cylinderGeometry args={[0, 0.35, 0.18, 12]} />
              <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Floor accent lines */}
            {[1, 2].map(f => (
              <mesh key={f} position-y={f * (building.height / 3)}>
                <boxGeometry args={[2.4, 0.06, 2.4]} />
                <meshStandardMaterial color={building.color} metalness={0.4} roughness={0.3} />
              </mesh>
            ))}
          </group>
        )}

        {/* ════════ EXPERIENCE TOWER — Terraced corporate tower ════════ */}
        {building.id === 'experience' && (
          <group>
            <mesh position-y={building.height * 0.2} castShadow receiveShadow>
              <boxGeometry args={[2.4, building.height * 0.4, 2.4]} />
              <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
            </mesh>
            <mesh position-y={building.height * 0.52} castShadow receiveShadow>
              <boxGeometry args={[1.9, building.height * 0.28, 1.9]} />
              <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
            </mesh>
            <mesh position-y={building.height * 0.8} castShadow receiveShadow>
              <boxGeometry args={[1.4, building.height * 0.32, 1.4]} />
              <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
            </mesh>
            {/* Terrace accent strips */}
            {[0.4, 0.66].map(f => (
              <mesh key={f} position-y={building.height * f}>
                <boxGeometry args={[2.5, 0.05, 2.5]} />
                <meshStandardMaterial color={building.color} metalness={0.4} roughness={0.3} />
              </mesh>
            ))}
            <GlassWindows width={2.4} height={building.height * 0.4} depth={2.4} rows={4} cols={4} color={building.color} />
          </group>
        )}

        {/* ════════ GITHUB — Octagonal glass building ════════ */}
        {building.id === 'github' && (
          <group>
            <mesh position-y={building.height / 2} castShadow receiveShadow>
              <cylinderGeometry args={[1.2, 1.3, building.height, 8]} />
              <meshStandardMaterial color={bodyColor} metalness={0.65} roughness={0.2} />
            </mesh>
            {/* Crown */}
            <mesh position-y={building.height}>
              <cylinderGeometry args={[1.35, 1.2, 0.15, 8]} />
              <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        )}

        {/* ════════ COMM TOWER — Radio/antenna tower ════════ */}
        {building.id === 'contact' && (
          <group>
            <mesh position-y={0.6} castShadow receiveShadow>
              <boxGeometry args={[1.2, 1.2, 1.2]} />
              <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.2} />
            </mesh>
            {/* Tower shaft */}
            <mesh position-y={building.height * 0.55}>
              <cylinderGeometry args={[0.1, 0.3, building.height * 0.7, 4]} />
              <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Antenna */}
            <mesh position-y={building.height * 0.92}>
              <cylinderGeometry args={[0.015, 0.08, 0.9, 4]} />
              <meshStandardMaterial color="#999999" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Signal rings */}
            {[0.4, 0.55, 0.7].map((f, i) => (
              <mesh key={i} position-y={building.height * f} rotation-x={-Math.PI / 2}>
                <ringGeometry args={[0.25 + i * 0.05, 0.3 + i * 0.05, 4]} />
                <meshStandardMaterial color="#999999" metalness={0.8} roughness={0.2} />
              </mesh>
            ))}
          </group>
        )}

        {/* ═══ BUILDING PLATFORM / FOUNDATION ═══ */}
        <mesh position-y={0.03} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[3.2, 3.2]} />
          <meshStandardMaterial color={isNight ? '#222222' : '#c0c0b8'} roughness={0.6} />
        </mesh>
      </group>

      {/* ═══ LABEL ═══ */}
      <BuildingLabel building={building} isHovered={isHovered} />

      {/* ═══ HOVER TOOLTIP ═══ */}
      {isHovered && phase === 'city' && <HoverTooltip building={building} />}
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   ALL BUILDINGS
   ═══════════════════════════════════════════════════ */
export function CityBuildings() {
  return (
    <group>
      {BUILDINGS.map((b) => <Building key={b.id} building={b} />)}
    </group>
  );
}
