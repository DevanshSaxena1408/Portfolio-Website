'use client';

import { useState, useEffect, useRef } from 'react';
import { useCityContext } from '@/context/CityContext';
import { PERSONAL_INFO } from '@/data/portfolio';

/* ─── Cinematic Loading Screen ────────────────────── */
export function CinematicOverlay() {
  const { phase, setPhase } = useCityContext();
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);

  const messages = [
    { text: 'INITIALIZING NEURAL SYSTEMS...', delay: 600 },
    { text: 'CONNECTING TO CITY GRID...', delay: 1400 },
    { text: 'BUILDING SKYLINE ARCHITECTURE...', delay: 2400 },
    { text: 'DEPLOYING METROPOLIS INFRASTRUCTURE...', delay: 3600 },
    { text: 'WELCOME TO DEVANSH TECH METROPOLIS', delay: 5200 },
    { text: 'AI SOFTWARE DEVELOPER · CLOUD ENGINEER', delay: 6400 },
  ];

  useEffect(() => {
    if (phase !== 'cinematic') return;
    const timers: NodeJS.Timeout[] = [];
    messages.forEach((m, i) => {
      timers.push(setTimeout(() => setStep(i), m.delay));
    });
    // Fade out overlay after camera lands
    timers.push(setTimeout(() => {
      setVisible(false);
      setTimeout(() => setPhase('city'), 800);
    }, 8500));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase !== 'cinematic' && !visible) return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'transparent',
        pointerEvents: visible ? 'all' : 'none',
        transition: 'opacity 0.8s ease',
        opacity: visible ? 1 : 0,
      }}
    >
      {/* Scan line effect */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,212,255,0.01) 3px, rgba(0,212,255,0.01) 6px)',
        pointerEvents: 'none',
        animation: 'fade-in 2s ease',
      }} />

      {/* Corner brackets */}
      <div style={{ position: 'absolute', top: 30, left: 30, width: 40, height: 40, borderTop: '2px solid rgba(0,212,255,0.4)', borderLeft: '2px solid rgba(0,212,255,0.4)' }} />
      <div style={{ position: 'absolute', top: 30, right: 30, width: 40, height: 40, borderTop: '2px solid rgba(0,212,255,0.4)', borderRight: '2px solid rgba(0,212,255,0.4)' }} />
      <div style={{ position: 'absolute', bottom: 30, left: 30, width: 40, height: 40, borderBottom: '2px solid rgba(0,212,255,0.4)', borderLeft: '2px solid rgba(0,212,255,0.4)' }} />
      <div style={{ position: 'absolute', bottom: 30, right: 30, width: 40, height: 40, borderBottom: '2px solid rgba(0,212,255,0.4)', borderRight: '2px solid rgba(0,212,255,0.4)' }} />

      {/* System version text */}
      <div style={{
        position: 'absolute', top: 38, left: 80,
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.55rem', color: 'rgba(0,212,255,0.3)',
        letterSpacing: '0.15em',
      }}>
        METROPOLIS OS v2.0.26
      </div>
      <div style={{
        position: 'absolute', top: 38, right: 80,
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.55rem', color: 'rgba(0,212,255,0.3)',
        letterSpacing: '0.15em',
      }}>
        SYS:ACTIVE
      </div>

      {/* Top scan line text messages */}
      <div style={{
        position: 'absolute', top: '28%', left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px',
      }}>
        {messages.slice(0, step + 1).map((m, i) => (
          <div
            key={i}
            style={{
              fontFamily: i >= 4 ? 'Orbitron, sans-serif' : 'JetBrains Mono, monospace',
              fontSize: i === 4 ? '1.6rem' : i === 5 ? '0.85rem' : '0.7rem',
              color: i >= 4 ? '#00d4ff' : 'rgba(0,212,255,0.45)',
              letterSpacing: i >= 4 ? '0.25em' : '0.15em',
              animation: 'slide-up 0.5s ease forwards',
              textShadow: i >= 4
                ? '0 0 20px #00d4ff, 0 0 60px rgba(0,212,255,0.3)'
                : '0 0 8px rgba(0,212,255,0.2)',
              fontWeight: i === 4 ? 700 : 400,
            }}
          >
            {i < 4 && (
              <span style={{
                color: '#7b2fff',
                marginRight: 10,
                textShadow: '0 0 10px #7b2fff',
              }}>
                &gt;
              </span>
            )}
            {m.text}
            {i < 4 && i === step && (
              <span style={{
                display: 'inline-block',
                width: 8, height: 14,
                background: '#00d4ff',
                marginLeft: 6,
                animation: 'flicker 1s step-end infinite',
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Neon loading bar */}
      <div style={{
        position: 'absolute', bottom: '22%', left: '50%',
        transform: 'translateX(-50%)', width: '280px',
      }}>
        <div style={{
          height: '3px', background: 'rgba(0,212,255,0.12)',
          borderRadius: 3, overflow: 'hidden',
          border: '1px solid rgba(0,212,255,0.1)',
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #7b2fff, #00d4ff, #00ffea)',
            width: `${Math.min(100, (step / (messages.length - 1)) * 100)}%`,
            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 0 15px #00d4ff, 0 0 30px rgba(0,212,255,0.3)',
          }} />
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          marginTop: 10,
        }}>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.5rem', color: 'rgba(0,212,255,0.35)',
            letterSpacing: '0.1em',
          }}>
            LOADING CITY ASSETS
          </span>
          <span style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.55rem', color: 'rgba(0,212,255,0.5)',
            letterSpacing: '0.1em',
            fontWeight: 600,
          }}>
            {Math.min(100, Math.round((step / (messages.length - 1)) * 100))}%
          </span>
        </div>
      </div>

      {/* Skip button */}
      <button
        onClick={() => { setVisible(false); setTimeout(() => setPhase('city'), 600); }}
        style={{
          position: 'absolute', bottom: '8%', right: '5%',
          background: 'rgba(0,10,30,0.4)', 
          border: '1px solid rgba(255,255,255,0.15)',
          color: 'rgba(255,255,255,0.35)', fontFamily: 'Orbitron, monospace',
          fontSize: '0.6rem', letterSpacing: '0.12em',
          padding: '10px 24px', borderRadius: 6, cursor: 'pointer',
          transition: 'all 0.3s',
          backdropFilter: 'blur(8px)',
        }}
        onMouseEnter={e => {
          (e.target as HTMLElement).style.borderColor = 'rgba(0,212,255,0.6)';
          (e.target as HTMLElement).style.color = '#00d4ff';
          (e.target as HTMLElement).style.boxShadow = '0 0 20px rgba(0,212,255,0.2)';
        }}
        onMouseLeave={e => {
          (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
          (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.35)';
          (e.target as HTMLElement).style.boxShadow = 'none';
        }}
      >
        SKIP INTRO →
      </button>
    </div>
  );
}

/* ─── Top Navigation HUD ──────────────────────────── */
export function TopHUD() {
  const { mode, toggleMode, phase, setIsTourActive } = useCityContext();
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-IN', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }));
      setDate(now.toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
      }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (phase === 'cinematic') return null;

  const isNight = mode === 'night';

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 22px', zIndex: 40,
      background: 'linear-gradient(180deg, rgba(2,4,8,0.92) 0%, rgba(2,4,8,0.6) 70%, transparent 100%)',
      pointerEvents: 'none',
      animation: 'slide-down 0.8s ease forwards',
    }}>
      {/* Left: City Name & Branding */}
      <div style={{ pointerEvents: 'all', display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Logo icon */}
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(123,47,255,0.15))',
          border: '1px solid rgba(0,212,255,0.4)',
          borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem',
          boxShadow: '0 0 15px rgba(0,212,255,0.15)',
        }}>
          🏙️
        </div>
        <div>
          <div style={{
            fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem',
            color: '#00d4ff', letterSpacing: '0.22em', fontWeight: 700,
            textShadow: '0 0 12px #00d4ff',
          }}>
            DEVANSH TECH METROPOLIS
          </div>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.52rem',
            color: 'rgba(0,212,255,0.45)', letterSpacing: '0.08em', marginTop: 2,
          }}>
            AI SOFTWARE DEVELOPER · CLOUD ENGINEER
          </div>
        </div>
      </div>

      {/* Center: Clock & Date */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: '1.1rem', color: 'rgba(255,255,255,0.5)',
          letterSpacing: '0.15em', fontWeight: 500,
        }}>
          {time}
        </div>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)',
          letterSpacing: '0.1em', marginTop: 2,
        }}>
          {date}
        </div>
      </div>

      {/* Right: Controls */}
      <div style={{ display: 'flex', gap: '10px', pointerEvents: 'all', alignItems: 'center' }}>
        {/* Status indicator */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 12px',
          background: 'rgba(0,255,65,0.05)',
          border: '1px solid rgba(0,255,65,0.2)',
          borderRadius: 6,
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%',
            background: '#00ff41',
            boxShadow: '0 0 8px #00ff41',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.5rem', color: 'rgba(0,255,65,0.7)',
            letterSpacing: '0.1em',
          }}>
            ONLINE
          </span>
        </div>

        {/* Guided Tour */}
        <button
          onClick={() => setIsTourActive(true)}
          className="glow-btn glow-btn-primary"
          style={{ fontSize: '0.58rem', padding: '8px 16px' }}
        >
          ▶ GUIDED TOUR
        </button>

        {/* Day/Night toggle */}
        <button
          onClick={toggleMode}
          style={{
            background: isNight
              ? 'rgba(255,215,0,0.08)' : 'rgba(0,50,120,0.15)',
            border: `1px solid ${isNight ? 'rgba(255,215,0,0.5)' : 'rgba(68,136,255,0.5)'}`,
            color: isNight ? '#ffd700' : '#88bbff',
            fontFamily: 'Orbitron, monospace',
            fontSize: '0.58rem', letterSpacing: '0.1em',
            padding: '8px 16px', borderRadius: 8, cursor: 'pointer',
            transition: 'all 0.4s ease',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
          onMouseEnter={e => {
            (e.target as HTMLElement).style.transform = 'translateY(-2px)';
            (e.target as HTMLElement).style.boxShadow = isNight
              ? '0 0 15px rgba(255,215,0,0.3)' : '0 0 15px rgba(68,136,255,0.3)';
          }}
          onMouseLeave={e => {
            (e.target as HTMLElement).style.transform = 'translateY(0)';
            (e.target as HTMLElement).style.boxShadow = 'none';
          }}
        >
          {isNight ? '☀ DAY' : '🌙 NIGHT'}
        </button>
      </div>
    </div>
  );
}

/* ─── Bottom Controls Hint ────────────────────────── */
export function BottomHUD() {
  const { phase } = useCityContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (phase === 'city') {
      const t = setTimeout(() => setVisible(true), 500);
      return () => clearTimeout(t);
    }
    setVisible(false);
  }, [phase]);

  if (phase !== 'city') return null;

  return (
    <div style={{
      position: 'fixed', bottom: '16px', left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex', gap: 16, zIndex: 40,
      pointerEvents: 'none',
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.6s ease',
    }}>
      {[
        { icon: '🖱', label: 'DRAG TO ROTATE' },
        { icon: '⚙', label: 'SCROLL TO ZOOM' },
        { icon: '👆', label: 'CLICK BUILDING' },
      ].map(({ icon, label }) => (
        <div key={label} style={{
          display: 'flex', alignItems: 'center', gap: 7,
          background: 'rgba(2,8,20,0.7)',
          border: '1px solid rgba(0,212,255,0.12)',
          borderRadius: 8, padding: '6px 14px',
          fontFamily: 'Orbitron, monospace', fontSize: '0.48rem',
          color: 'rgba(0,212,255,0.45)', letterSpacing: '0.08em',
          backdropFilter: 'blur(12px)',
        }}>
          <span style={{ fontSize: '0.7rem' }}>{icon}</span> {label}
        </div>
      ))}
    </div>
  );
}

/* ─── Stats HUD (bottom-left corner) ─────────────── */
export function StatsHUD() {
  const { phase } = useCityContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (phase === 'city') {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
    setVisible(false);
  }, [phase]);

  if (phase !== 'city') return null;

  const stats = [
    { label: 'PROJECTS', value: PERSONAL_INFO.stats.projects, color: '#00d4ff' },
    { label: 'TECH', value: PERSONAL_INFO.stats.technologies, color: '#7b2fff' },
    { label: 'YEARS', value: PERSONAL_INFO.stats.yearsCoding, color: '#1db954' },
    { label: 'CGPA', value: PERSONAL_INFO.stats.cgpa, color: '#ff9900' },
  ];

  return (
    <div style={{
      position: 'fixed', bottom: '60px', left: '16px',
      display: 'flex', flexDirection: 'column', gap: 6,
      zIndex: 40, pointerEvents: 'none',
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.8s ease',
    }}>
      {/* Header */}
      <div style={{
        fontFamily: 'Orbitron, monospace',
        fontSize: '0.48rem',
        color: 'rgba(0,212,255,0.35)',
        letterSpacing: '0.15em',
        marginBottom: 2,
        paddingLeft: 4,
      }}>
        ▸ QUICK STATS
      </div>

      {stats.map((s, i) => (
        <div
          key={s.label}
          style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'rgba(2,8,20,0.7)',
            border: '1px solid rgba(0,212,255,0.08)',
            borderLeft: `2px solid ${s.color}`,
            borderRadius: '0 8px 8px 0', padding: '7px 14px',
            backdropFilter: 'blur(12px)',
            animation: `slide-up 0.5s ease forwards`,
            animationDelay: `${i * 0.1}s`,
            opacity: 0,
          }}
        >
          <span style={{
            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.5rem',
            color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em',
            width: 60,
          }}>{s.label}</span>
          <span style={{
            fontFamily: 'Orbitron, monospace', fontSize: '0.72rem',
            color: s.color, fontWeight: 700,
            textShadow: `0 0 8px ${s.color}`,
          }}>{s.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ─── Coordinate Display (bottom-right) ──────────── */
export function CoordinatesHUD() {
  const { phase, mode } = useCityContext();

  if (phase !== 'city') return null;

  return (
    <div style={{
      position: 'fixed', bottom: '60px', right: '16px',
      display: 'flex', flexDirection: 'column', gap: 4,
      zIndex: 35, pointerEvents: 'none',
      animation: 'fade-in 1s ease forwards',
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.5rem',
        color: 'rgba(0,212,255,0.2)',
        letterSpacing: '0.08em',
        textAlign: 'right',
      }}>
        MODE: {mode.toUpperCase()}
      </div>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.5rem',
        color: 'rgba(0,212,255,0.2)',
        letterSpacing: '0.08em',
        textAlign: 'right',
      }}>
        BUILDINGS: 7 · ACTIVE
      </div>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.5rem',
        color: 'rgba(0,212,255,0.2)',
        letterSpacing: '0.08em',
        textAlign: 'right',
      }}>
        STATUS: EXPLORE
      </div>
    </div>
  );
}
