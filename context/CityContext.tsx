'use client';

import { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react';

type DayNightMode = 'day' | 'night';
type AppPhase = 'cinematic' | 'city' | 'building';

interface CityContextType {
  mode: DayNightMode;
  toggleMode: () => void;
  phase: AppPhase;
  setPhase: (p: AppPhase) => void;
  activeBuilding: string | null;
  setActiveBuilding: (id: string | null) => void;
  hoveredBuilding: string | null;
  setHoveredBuilding: (id: string | null) => void;
  isMinimapExpanded: boolean;
  setIsMinimapExpanded: (v: boolean) => void;
  isTourActive: boolean;
  setIsTourActive: (v: boolean) => void;
  tourStep: number;
  setTourStep: (s: number) => void;
  cameraTarget: [number, number, number] | null;
  setCameraTarget: (t: [number, number, number] | null) => void;
  isTransitioning: boolean;
}

const CityContext = createContext<CityContextType | null>(null);

export function CityProvider({ children }: { children: ReactNode }) {
  // Auto-detect day/night based on local time
  const hour = new Date().getHours();
  const initialMode: DayNightMode = hour >= 6 && hour < 19 ? 'day' : 'night';

  const [mode, setMode] = useState<DayNightMode>(initialMode);
  const [phase, setPhase] = useState<AppPhase>('cinematic');
  const [activeBuilding, setActiveBuilding] = useState<string | null>(null);
  const [hoveredBuilding, setHoveredBuilding] = useState<string | null>(null);
  const [isMinimapExpanded, setIsMinimapExpanded] = useState(false);
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [cameraTarget, setCameraTarget] = useState<[number, number, number] | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const toggleMode = useCallback(() => {
    setIsTransitioning(true);
    // Small delay for transition feel
    setTimeout(() => {
      setMode(prev => (prev === 'night' ? 'day' : 'night'));
      setTimeout(() => setIsTransitioning(false), 600);
    }, 100);
  }, []);

  return (
    <CityContext.Provider
      value={{
        mode, toggleMode,
        phase, setPhase,
        activeBuilding, setActiveBuilding,
        hoveredBuilding, setHoveredBuilding,
        isMinimapExpanded, setIsMinimapExpanded,
        isTourActive, setIsTourActive,
        tourStep, setTourStep,
        cameraTarget, setCameraTarget,
        isTransitioning,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}

export function useCityContext() {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error('useCityContext must be used inside CityProvider');
  return ctx;
}
