'use client';

import dynamic from 'next/dynamic';
import { CityProvider } from '@/context/CityContext';
import { CinematicOverlay, TopHUD, BottomHUD, StatsHUD, CoordinatesHUD } from '@/components/ui/HUD';
import { GameMiniMap } from '@/components/ui/GameMiniMap';
import { GuidedTourOverlay } from '@/components/ui/GuidedTour';
import { DayNightTransition } from '@/components/ui/DayNightTransition';
import { BuildingInterior } from '@/components/ui/BuildingInterior';

const CityCanvas = dynamic(() => import('@/components/CityCanvas'), {
  ssr: false,
  loading: () => (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'radial-gradient(ellipse at center, #050a1a 0%, #020408 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', gap: 24,
    }}>
      <div style={{
        width: 80, height: 80, position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          border: '2px solid rgba(0,212,255,0.1)',
          borderTop: '2px solid #00d4ff',
          borderRadius: '50%',
          animation: 'rotate-slow 1.5s linear infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 8,
          border: '2px solid rgba(123,47,255,0.1)',
          borderBottom: '2px solid #7b2fff',
          borderRadius: '50%',
          animation: 'rotate-slow 2s linear infinite reverse',
        }} />
        <div style={{
          width: 12, height: 12,
          background: '#00d4ff', borderRadius: '50%',
          boxShadow: '0 0 20px #00d4ff, 0 0 40px rgba(0,212,255,0.4)',
          animation: 'pulse-glow 1.5s ease-in-out infinite',
        }} />
      </div>
      <div style={{
        fontFamily: 'Orbitron, monospace',
        color: '#00d4ff', fontSize: '0.65rem',
        letterSpacing: '0.25em',
        textShadow: '0 0 10px #00d4ff',
      }}>
        LOADING METROPOLIS
      </div>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        color: 'rgba(0,212,255,0.3)', fontSize: '0.5rem',
        letterSpacing: '0.1em',
      }}>
        INITIALIZING 3D ENVIRONMENT...
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <CityProvider>
      {/* 3D Scene */}
      <div style={{ position: 'fixed', inset: 0, background: '#020408' }}>
        <CityCanvas />
      </div>

      {/* Cinematic intro overlay */}
      <CinematicOverlay />

      {/* Day/Night transition */}
      <DayNightTransition />

      {/* HUD elements */}
      <TopHUD />
      <StatsHUD />
      <BottomHUD />
      <CoordinatesHUD />

      {/* Guided tour overlay */}
      <GuidedTourOverlay />

      {/* Game-style minimap */}
      <GameMiniMap />

      {/* Building interior panels (Phase 3) */}
      <BuildingInterior />
    </CityProvider>
  );
}
