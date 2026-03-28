'use client';

import { useState } from 'react';
import { useCityContext } from '@/context/CityContext';
import { BUILDINGS } from '@/data/portfolio';

/* ─── Single building on the minimap ──────────────── */
function MinimapBuilding({ b, isActive, isHovered, onClick }: {
  b: typeof BUILDINGS[0];
  isActive: boolean;
  isHovered: boolean;
  onClick: () => void;
}) {
  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      {/* Glow ring */}
      {(isActive || isHovered) && (
        <circle
          cx={b.mapPosition.x * 3.2}
          cy={b.mapPosition.y * 3.2}
          r={14}
          fill="none"
          stroke={b.color}
          strokeWidth={1}
          opacity={0.3}
        >
          <animate
            attributeName="r"
            values="12;18;12"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.3;0.1;0.3"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Building dot */}
      <circle
        cx={b.mapPosition.x * 3.2}
        cy={b.mapPosition.y * 3.2}
        r={isActive ? 10 : isHovered ? 9 : 7}
        fill={isActive || isHovered ? b.color : 'rgba(0,0,0,0.7)'}
        stroke={b.color}
        strokeWidth={isActive ? 2.5 : 1.5}
        style={{
          filter: isActive || isHovered
            ? `drop-shadow(0 0 8px ${b.color})`
            : `drop-shadow(0 0 2px ${b.color}44)`,
          transition: 'all 0.25s ease',
        }}
      />

      {/* Icon */}
      <text
        x={b.mapPosition.x * 3.2}
        y={b.mapPosition.y * 3.2 + 4}
        textAnchor="middle"
        fontSize="10"
        fill={isActive || isHovered ? '#000' : 'white'}
        style={{ fontFamily: 'monospace', pointerEvents: 'none' }}
      >
        {b.mapIcon}
      </text>
    </g>
  );
}

/* ─── The main map SVG ────────────────────────────── */
function MiniMapContent({ expanded }: { expanded: boolean }) {
  const { activeBuilding, hoveredBuilding, setCameraTarget } = useCityContext();

  const handleBuildingClick = (b: typeof BUILDINGS[0]) => {
    setCameraTarget(b.position);
  };

  // Player position (approximate center)
  const playerX = 50 * 3.2;
  const playerY = 50 * 3.2;

  const svgSize = expanded ? 320 : 140;

  return (
    <svg
      width={svgSize}
      height={svgSize}
      viewBox="0 0 320 320"
      style={{ display: 'block' }}
    >
      {/* Background */}
      <defs>
        <radialGradient id="mapBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,20,40,0.98)" />
          <stop offset="100%" stopColor="rgba(2,4,8,0.98)" />
        </radialGradient>
        <radialGradient id="playerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,212,255,0.3)" />
          <stop offset="100%" stopColor="rgba(0,212,255,0)" />
        </radialGradient>
      </defs>

      <rect width="320" height="320" fill="url(#mapBg)" />

      {/* Grid lines */}
      {[64, 128, 192, 256].map(v => (
        <g key={v}>
          <line x1={v} y1="0" x2={v} y2="320" stroke="rgba(0,212,255,0.06)" strokeWidth="1" />
          <line x1="0" y1={v} x2="320" y2={v} stroke="rgba(0,212,255,0.06)" strokeWidth="1" />
        </g>
      ))}

      {/* Roads */}
      <line x1="0" y1="160" x2="320" y2="160" stroke="rgba(0,212,255,0.12)" strokeWidth="2" />
      <line x1="160" y1="0" x2="160" y2="320" stroke="rgba(0,212,255,0.12)" strokeWidth="2" />

      {/* Connection lines between buildings */}
      {[
        ['hq', 'innovation'], ['hq', 'skills'], ['hq', 'cloud'],
        ['hq', 'experience'], ['hq', 'github'], ['hq', 'contact'],
      ].map(([a, b]) => {
        const bA = BUILDINGS.find(x => x.id === a)!;
        const bB = BUILDINGS.find(x => x.id === b)!;
        return (
          <line
            key={`${a}-${b}`}
            x1={bA.mapPosition.x * 3.2} y1={bA.mapPosition.y * 3.2}
            x2={bB.mapPosition.x * 3.2} y2={bB.mapPosition.y * 3.2}
            stroke="rgba(0,212,255,0.1)"
            strokeWidth="1"
            strokeDasharray="3 5"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="16"
              dur="3s"
              repeatCount="indefinite"
            />
          </line>
        );
      })}

      {/* Buildings */}
      {BUILDINGS.map(b => (
        <MinimapBuilding
          key={b.id}
          b={b}
          isActive={activeBuilding === b.id}
          isHovered={hoveredBuilding === b.id}
          onClick={() => handleBuildingClick(b)}
        />
      ))}

      {/* Building labels (expanded only) */}
      {expanded && BUILDINGS.map(b => (
        <text
          key={`lbl-${b.id}`}
          x={b.mapPosition.x * 3.2}
          y={b.mapPosition.y * 3.2 + 20}
          textAnchor="middle"
          fontSize="8"
          fill={b.color}
          style={{ fontFamily: 'Orbitron, monospace', opacity: 0.85 }}
        >
          {b.name}
        </text>
      ))}

      {/* Player glow */}
      <circle cx={playerX} cy={playerY} r="20" fill="url(#playerGlow)" />

      {/* Player dot ring */}
      <circle cx={playerX} cy={playerY} r="6" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="6;12;6" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx={playerX} cy={playerY} r="3.5" fill="#00d4ff" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0.5;0.9" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx={playerX} cy={playerY} r="2" fill="white" />

      {/* Compass */}
      <g>
        <text x="160" y="14" textAnchor="middle" fontSize="9" fill="rgba(0,212,255,0.6)"
          style={{ fontFamily: 'Orbitron, monospace', fontWeight: 600 }}>N</text>
        <text x="160" y="316" textAnchor="middle" fontSize="8" fill="rgba(0,212,255,0.3)"
          style={{ fontFamily: 'Orbitron, monospace' }}>S</text>
        <text x="8" y="163" textAnchor="start" fontSize="8" fill="rgba(0,212,255,0.3)"
          style={{ fontFamily: 'Orbitron, monospace' }}>W</text>
        <text x="312" y="163" textAnchor="end" fontSize="8" fill="rgba(0,212,255,0.3)"
          style={{ fontFamily: 'Orbitron, monospace' }}>E</text>
      </g>

      {/* Border */}
      <rect width="320" height="320" fill="none" stroke="rgba(0,212,255,0.2)" strokeWidth="1" />
    </svg>
  );
}

/* ─── Minimap Container ───────────────────────────── */
export function GameMiniMap() {
  const { phase, isMinimapExpanded, setIsMinimapExpanded } = useCityContext();

  if (phase === 'cinematic') return null;

  return (
    <div className="minimap-container" style={{ animation: 'scale-in 0.5s ease forwards', animationDelay: '0.3s', opacity: 0 }}>
      {!isMinimapExpanded ? (
        // Collapsed state — circular minimap
        <div
          className="minimap-collapsed"
          onClick={() => setIsMinimapExpanded(true)}
          title="Click to expand map"
        >
          <MiniMapContent expanded={false} />
        </div>
      ) : (
        // Expanded state — full overlay map
        <div className="minimap-expanded">
          {/* Header */}
          <div style={{
            padding: '12px 18px',
            borderBottom: '1px solid rgba(0,212,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(0,10,30,0.5)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.9rem' }}>🗺</span>
              <span style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: '0.62rem',
                letterSpacing: '0.12em',
                color: '#00d4ff',
                fontWeight: 600,
              }}>
                CITY MAP
              </span>
            </div>
            <button
              onClick={() => setIsMinimapExpanded(false)}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                fontSize: '0.75rem',
                lineHeight: 1,
                padding: '4px 8px',
                borderRadius: 4,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                (e.target as HTMLElement).style.borderColor = 'rgba(0,212,255,0.4)';
                (e.target as HTMLElement).style.color = '#00d4ff';
              }}
              onMouseLeave={e => {
                (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)';
                (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)';
              }}
            >
              ✕
            </button>
          </div>

          {/* Map */}
          <MiniMapContent expanded={true} />

          {/* Legend */}
          <div style={{
            padding: '10px 14px',
            borderTop: '1px solid rgba(0,212,255,0.12)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5px',
          }}>
            {BUILDINGS.map(b => (
              <div key={b.id} style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                fontSize: '0.55rem', color: 'rgba(255,255,255,0.6)',
                fontFamily: 'JetBrains Mono, monospace',
                padding: '2px 4px',
                borderRadius: 4,
                transition: 'background 0.2s',
                cursor: 'default',
              }}>
                <span style={{
                  color: b.color, fontSize: '0.7rem',
                  textShadow: `0 0 4px ${b.color}44`,
                }}>{b.mapIcon}</span>
                {b.name}
              </div>
            ))}
          </div>

          {/* Touch to navigate hint */}
          <div style={{
            padding: '8px 14px',
            fontSize: '0.5rem',
            color: 'rgba(0,212,255,0.4)',
            fontFamily: 'Orbitron, monospace',
            letterSpacing: '0.06em',
            textAlign: 'center',
            borderTop: '1px solid rgba(0,212,255,0.08)',
          }}>
            CLICK A BUILDING TO NAVIGATE
          </div>
        </div>
      )}
    </div>
  );
}
