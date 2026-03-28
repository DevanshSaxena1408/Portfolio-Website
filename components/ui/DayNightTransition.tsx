'use client';

import { useCityContext } from '@/context/CityContext';

/* ═══════════════════════════════════════════════════
   DAY/NIGHT TRANSITION OVERLAY
   Flash animation when switching modes
   ═══════════════════════════════════════════════════ */
export function DayNightTransition() {
  const { isTransitioning, mode } = useCityContext();

  if (!isTransitioning) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        pointerEvents: 'none',
        background: mode === 'night'
          ? 'radial-gradient(ellipse at center, rgba(0,212,255,0.15) 0%, rgba(0,0,30,0.6) 50%, rgba(0,0,0,0.8) 100%)'
          : 'radial-gradient(ellipse at center, rgba(255,255,200,0.25) 0%, rgba(200,180,100,0.15) 50%, transparent 100%)',
        animation: 'transition-flash 0.7s ease-out forwards',
      }}
    >
      {/* Mode icon */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '3rem',
        animation: 'scale-in 0.4s ease forwards',
      }}>
        {mode === 'night' ? '🌙' : '☀️'}
      </div>
    </div>
  );
}
