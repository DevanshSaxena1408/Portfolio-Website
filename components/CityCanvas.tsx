'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  CityEnvironment,
  CityGround,
  CityTrees,
  Cars,
  People,
  StreetLamps,
  DataStreams,
  CityParticles,
  Drones,
} from './scene/CityEnvironment';
import { CityBuildings } from './scene/CityBuildings';
import { BackgroundBuildings, CitySign } from './scene/CityDecorations';
import { CinematicCamera, ExploreControls } from './scene/CameraController';

export default function CityCanvas() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 100, 100], fov: 55, near: 0.1, far: 500 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      }}
      dpr={[1, 1.5]}
      style={{ position: 'absolute', inset: 0 }}
      onCreated={({ gl }) => {
        gl.toneMapping = 4;
        gl.toneMappingExposure = 1.2;
      }}
    >
      {/* Camera */}
      <CinematicCamera />
      <ExploreControls />

      {/* Environment + Lighting */}
      <CityEnvironment />
      <CityGround />

      {/* Buildings */}
      <CityBuildings />
      <BackgroundBuildings />
      <CitySign />

      {/* City life */}
      <CityTrees />
      <Cars />
      <People />
      <StreetLamps />

      {/* Effects (optional) */}
      <Suspense fallback={null}>
        <DataStreams />
        <CityParticles />
        <Drones />
      </Suspense>
    </Canvas>
  );
}
