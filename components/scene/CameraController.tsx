'use client';

import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { gsap } from 'gsap';
import * as THREE from 'three';
import { useCityContext } from '@/context/CityContext';

/* ═══════════════════════════════════════════════════
   CINEMATIC FLY-IN CAMERA
   ═══════════════════════════════════════════════════ */
const CINEMATIC_KEYFRAMES = [
  { pos: new THREE.Vector3(0, 100, 100), target: new THREE.Vector3(0, 0, 0) },  // Space
  { pos: new THREE.Vector3(0, 60, 70),   target: new THREE.Vector3(0, 0, 0) },  // Descending
  { pos: new THREE.Vector3(25, 30, 45),  target: new THREE.Vector3(0, 3, 0) },  // Sweeping approach
  { pos: new THREE.Vector3(12, 16, 28),  target: new THREE.Vector3(0, 2, 0) },  // Close sweep
  { pos: new THREE.Vector3(0, 10, 22),   target: new THREE.Vector3(0, 2, 0) },  // Landing
];

export function CinematicCamera() {
  const { camera } = useThree();
  const { phase, setPhase, cameraTarget } = useCityContext();
  const targetRef = useRef(new THREE.Vector3(0, 0, 0));
  const isAnimatingRef = useRef(false);

  // Run cinematic on mount
  useEffect(() => {
    if (phase !== 'cinematic') return;

    isAnimatingRef.current = true;
    const start = CINEMATIC_KEYFRAMES[0];
    camera.position.copy(start.pos);
    targetRef.current.copy(start.target);

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        setPhase('city');
      },
    });

    CINEMATIC_KEYFRAMES.forEach((kf, i) => {
      if (i === 0) return;
      tl.to(camera.position, {
        x: kf.pos.x, y: kf.pos.y, z: kf.pos.z,
        duration: i === 1 ? 3.5 : 2,
        ease: i === CINEMATIC_KEYFRAMES.length - 1 ? 'power2.out' : 'power1.inOut',
      }, i === 1 ? 0 : '>');
      tl.to(targetRef.current, {
        x: kf.target.x, y: kf.target.y, z: kf.target.z,
        duration: i === 1 ? 3.5 : 2,
        ease: 'power1.inOut',
      }, i === 1 ? 0 : '<');
    });

    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Navigate to building (from minimap click)
  useEffect(() => {
    if (!cameraTarget || phase !== 'city') return;
    gsap.to(camera.position, {
      x: cameraTarget[0],
      y: cameraTarget[1] + 10,
      z: cameraTarget[2] + 16,
      duration: 1.8,
      ease: 'power2.inOut',
    });
    gsap.to(targetRef.current, {
      x: cameraTarget[0],
      y: cameraTarget[1],
      z: cameraTarget[2],
      duration: 1.8,
      ease: 'power2.inOut',
    });
  }, [cameraTarget, camera, phase]);

  useFrame(() => {
    camera.lookAt(targetRef.current);
  });

  return null;
}

/* ═══════════════════════════════════════════════════
   EXPLORE MODE ORBIT CONTROLS
   ═══════════════════════════════════════════════════ */
export function ExploreControls() {
  const { camera, gl } = useThree();
  const { phase } = useCityContext();
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const spherical = useRef(new THREE.Spherical());
  const target = useRef(new THREE.Vector3(0, 2, 0));

  useEffect(() => {
    if (phase !== 'city') return;

    const offset = camera.position.clone().sub(target.current);
    spherical.current.setFromVector3(offset);

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      spherical.current.theta -= (e.clientX - lastMouse.current.x) * 0.005;
      spherical.current.phi = THREE.MathUtils.clamp(
        spherical.current.phi + (e.clientY - lastMouse.current.y) * 0.004,
        0.15, 1.4
      );
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => { isDragging.current = false; };
    const onWheel = (e: WheelEvent) => {
      spherical.current.radius = THREE.MathUtils.clamp(
        spherical.current.radius + e.deltaY * 0.02, 6, 60
      );
    };

    // Touch handling
    let lastTouch = { x: 0, y: 0 };
    let lastPinchDist = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging.current = true;
        lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        lastPinchDist = Math.sqrt(dx * dx + dy * dy);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDragging.current) {
        spherical.current.theta -= (e.touches[0].clientX - lastTouch.x) * 0.006;
        spherical.current.phi = THREE.MathUtils.clamp(
          spherical.current.phi + (e.touches[0].clientY - lastTouch.y) * 0.005,
          0.15, 1.4
        );
        lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        spherical.current.radius = THREE.MathUtils.clamp(
          spherical.current.radius - (dist - lastPinchDist) * 0.05, 6, 60
        );
        lastPinchDist = dist;
      }
    };
    const onTouchEnd = () => { isDragging.current = false; };

    const el = gl.domElement;
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    el.addEventListener('touchend', onTouchEnd);

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [phase, camera, gl]);

  useFrame(() => {
    if (phase !== 'city') return;
    const offset = new THREE.Vector3().setFromSpherical(spherical.current);
    camera.position.copy(target.current).add(offset);
    camera.lookAt(target.current);
  });

  return null;
}
