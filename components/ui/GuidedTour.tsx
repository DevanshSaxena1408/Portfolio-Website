'use client';

import { useEffect, useCallback } from 'react';
import { useCityContext } from '@/context/CityContext';
import { BUILDINGS } from '@/data/portfolio';

const TOUR_STOPS = [
  {
    buildingId: 'hq',
    title: 'HQ Tower',
    subtitle: 'About Me',
    description: 'Welcome to the headquarters! This is where you\'ll find everything about Devansh — developer profile, education, mission, and quick stats.',
    icon: '⭐',
    duration: 4000,
  },
  {
    buildingId: 'innovation',
    title: 'Innovation Center',
    subtitle: 'Projects',
    description: 'Explore 4+ projects including Medicare, DevMatch, RideEase, and MindfulVista — spanning AI, Full Stack, and Mobile development.',
    icon: '💡',
    duration: 4000,
  },
  {
    buildingId: 'skills',
    title: 'Skills Research Lab',
    subtitle: 'Technologies',
    description: '20+ technologies mastered — from Python and React to LLM systems and AWS cloud infrastructure.',
    icon: '⚗️',
    duration: 4000,
  },
  {
    buildingId: 'cloud',
    title: 'Cloud Infrastructure Hub',
    subtitle: 'Architecture',
    description: 'Deep dive into cloud platforms, deployment architecture, and CI/CD pipelines powering scalable systems.',
    icon: '☁️',
    duration: 4000,
  },
  {
    buildingId: 'experience',
    title: 'Experience Tower',
    subtitle: 'Work History',
    description: '4 professional roles — Nokia AI R&D, Intel Unnati, PixAdora Media, and NayePankh Foundation.',
    icon: '💼',
    duration: 4000,
  },
  {
    buildingId: 'github',
    title: 'Open Source Center',
    subtitle: 'GitHub',
    description: 'Check out the open source contributions, repositories, and coding activity on GitHub.',
    icon: '🐙',
    duration: 4000,
  },
  {
    buildingId: 'contact',
    title: 'Communication Tower',
    subtitle: 'Contact',
    description: 'Get in touch — email, LinkedIn, GitHub, and download a professional resume.',
    icon: '📡',
    duration: 4000,
  },
];

export function GuidedTourOverlay() {
  const { isTourActive, setIsTourActive, tourStep, setTourStep, setCameraTarget, phase } = useCityContext();

  // Auto-advance the tour
  useEffect(() => {
    if (!isTourActive || phase !== 'city') return;

    const stop = TOUR_STOPS[tourStep];
    if (!stop) {
      // Tour complete
      setIsTourActive(false);
      setTourStep(0);
      return;
    }

    // Navigate camera to building
    const building = BUILDINGS.find(b => b.id === stop.buildingId);
    if (building) {
      setCameraTarget(building.position);
    }

    // Auto-advance
    const timer = setTimeout(() => {
      setTourStep(tourStep + 1);
    }, stop.duration);

    return () => clearTimeout(timer);
  }, [isTourActive, tourStep, phase, setCameraTarget, setIsTourActive, setTourStep]);

  const handleNext = useCallback(() => {
    if (tourStep >= TOUR_STOPS.length - 1) {
      setIsTourActive(false);
      setTourStep(0);
    } else {
      setTourStep(tourStep + 1);
    }
  }, [tourStep, setIsTourActive, setTourStep]);

  const handleStop = useCallback(() => {
    setIsTourActive(false);
    setTourStep(0);
  }, [setIsTourActive, setTourStep]);

  if (!isTourActive || phase !== 'city') return null;

  const stop = TOUR_STOPS[tourStep];
  if (!stop) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '80px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 60,
      pointerEvents: 'all',
      animation: 'slide-up 0.5s ease forwards',
    }}>
      {/* Tour card */}
      <div style={{
        background: 'rgba(2, 8, 20, 0.92)',
        border: '1px solid rgba(0,212,255,0.3)',
        borderRadius: 16,
        padding: '20px 28px',
        minWidth: 380,
        maxWidth: 440,
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 30px rgba(0,212,255,0.1)',
      }}>
        {/* Progress bar */}
        <div style={{
          display: 'flex', gap: 4, marginBottom: 16,
        }}>
          {TOUR_STOPS.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3,
              background: i <= tourStep ? '#00d4ff' : 'rgba(0,212,255,0.15)',
              borderRadius: 2,
              transition: 'background 0.3s',
              boxShadow: i <= tourStep ? '0 0 6px rgba(0,212,255,0.5)' : 'none',
            }} />
          ))}
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <span style={{ fontSize: '1.4rem' }}>{stop.icon}</span>
          <div>
            <div style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '0.85rem',
              color: '#00d4ff',
              letterSpacing: '0.12em',
              fontWeight: 700,
              textShadow: '0 0 10px rgba(0,212,255,0.4)',
            }}>
              {stop.title}
            </div>
            <div style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.55rem',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '0.08em',
              marginTop: 2,
            }}>
              {stop.subtitle}
            </div>
          </div>
          <div style={{
            marginLeft: 'auto',
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.55rem',
            color: 'rgba(0,212,255,0.5)',
          }}>
            {tourStep + 1} / {TOUR_STOPS.length}
          </div>
        </div>

        {/* Description */}
        <p style={{
          fontFamily: 'Outfit, Inter, sans-serif',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.65)',
          lineHeight: 1.6,
          marginBottom: 16,
        }}>
          {stop.description}
        </p>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={handleStop}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.4)',
              fontFamily: 'Orbitron, monospace',
              fontSize: '0.55rem',
              letterSpacing: '0.08em',
              padding: '8px 16px',
              borderRadius: 6,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.borderColor = 'rgba(255,100,100,0.4)';
              (e.target as HTMLElement).style.color = '#ff6666';
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
              (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.4)';
            }}
          >
            ■ END TOUR
          </button>

          <button
            onClick={handleNext}
            className="glow-btn glow-btn-primary"
            style={{ fontSize: '0.55rem', padding: '8px 18px' }}
          >
            {tourStep >= TOUR_STOPS.length - 1 ? 'FINISH ✓' : 'NEXT →'}
          </button>
        </div>
      </div>
    </div>
  );
}
