'use client';

import { useEffect, useRef, useCallback } from 'react';
import { prepare, layout } from '@chenglou/pretext';
import { FluidSimulation } from './fluid-engine';

// ASCII characters sorted by visual density (light to heavy)
const ASCII_CHARS = ' .,:;i1tfLCG08@';
const FONT = '14px monospace';
const SCALE = 0.5; // Render at half resolution for performance (PF-11)
const CELL_SIZE = 12; // Conservative grid cell size for 2019 Intel MacBook
const BASE_COLOR = { r: 148, g: 163, b: 184 }; // slate-400 (#94a3b8)
const MIN_OPACITY = 0.05;
const MAX_OPACITY = 0.6;
const DENSITY_AMOUNT = 8;
const VELOCITY_SCALE = 0.3;
const LOW_FPS_THRESHOLD = 20; // Fallback threshold (fps)
const LOW_FPS_CONSECUTIVE = 60; // Frames below threshold before fallback

// CSS-only fallback gradient (matches dark theme)
const FALLBACK_GRADIENT =
  'radial-gradient(ellipse at 50% 50%, rgba(30,41,59,0.8) 0%, rgba(15,23,42,1) 100%)';

export function PretextBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1, y: -1 });
  const prevMouseRef = useRef({ x: -1, y: -1 });
  const animFrameRef = useRef<number>(0);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const lowFpsCountRef = useRef(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Measure character widths using Pretext's prepare + layout
    // Pretext is measurement-only (Pitfall 1): we use it to get character dimensions
    const charData = ASCII_CHARS.split('').map((ch) => {
      const p = prepare(ch, FONT);
      const l = layout(p, Infinity, 14);
      return { char: ch, height: l.height };
    });

    let cellSize = CELL_SIZE;
    let simulation: FluidSimulation;
    let cols: number;
    let rows: number;
    let canvasW: number;
    let canvasH: number;

    function initSimulation() {
      canvasW = Math.floor(window.innerWidth * SCALE);
      canvasH = Math.floor(window.innerHeight * SCALE);
      canvas!.width = canvasW;
      canvas!.height = canvasH;

      cols = Math.floor(canvasW / cellSize);
      rows = Math.floor(canvasH / cellSize);
      const gridSize = Math.max(cols, rows);
      simulation = new FluidSimulation(gridSize, gridSize, {
        diffusion: 0.0001,
        viscosity: 0,
        iterations: 4,
      });
    }

    initSimulation();

    // Frame timing for performance monitoring
    let lastTime = performance.now();
    const frameTimes: number[] = [];

    function animate() {
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05); // Cap delta to prevent instability
      lastTime = now;

      // Performance tracking
      frameTimes.push(now);
      // Keep only last 60 frame timestamps
      while (frameTimes.length > 61) frameTimes.shift();

      // Calculate FPS from last 60 frames
      if (frameTimes.length > 1) {
        const elapsed = frameTimes[frameTimes.length - 1] - frameTimes[0];
        const fps = ((frameTimes.length - 1) / elapsed) * 1000;

        if (fps < LOW_FPS_THRESHOLD) {
          lowFpsCountRef.current++;
          if (lowFpsCountRef.current >= LOW_FPS_CONSECUTIVE) {
            // Activate CSS fallback and stop Canvas rendering
            if (canvas) canvas.style.display = 'none';
            if (fallbackRef.current) {
              fallbackRef.current.style.display = 'block';
            }
            return; // Stop the animation loop
          }
        } else {
          lowFpsCountRef.current = Math.max(0, lowFpsCountRef.current - 1);
        }
      }

      // Add density and velocity at cursor position (PF-02: cursor interaction)
      const mx = mouseRef.current.x * SCALE;
      const my = mouseRef.current.y * SCALE;
      const pmx = prevMouseRef.current.x * SCALE;
      const pmy = prevMouseRef.current.y * SCALE;

      if (mx >= 0 && my >= 0) {
        const gx = mx / cellSize;
        const gy = my / cellSize;

        // Add density at cursor position
        for (let di = -1; di <= 1; di++) {
          for (let dj = -1; dj <= 1; dj++) {
            simulation.addDensity(
              gx + di,
              gy + dj,
              DENSITY_AMOUNT * dt * 60
            );
          }
        }

        // Add velocity based on cursor movement
        if (pmx >= 0 && pmy >= 0) {
          const dvx = (mx - pmx) * VELOCITY_SCALE;
          const dvy = (my - pmy) * VELOCITY_SCALE;
          simulation.addVelocity(gx, gy, dvx, dvy);
        }
      }
      prevMouseRef.current = { ...mouseRef.current };

      // Advance fluid simulation
      simulation.step(dt);

      // Clear canvas
      ctx!.clearRect(0, 0, canvasW, canvasH);

      // Render ASCII characters based on density
      ctx!.font = FONT;
      ctx!.textBaseline = 'top';

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const d = simulation.getDensity(i + 1, j + 1); // +1 because fluid grid has boundary
          if (d < 0.01) continue; // Skip nearly-empty cells for performance

          // Map density to character index (clamped 0 to chars length - 1)
          const charIndex = Math.min(
            Math.floor(d * (ASCII_CHARS.length - 1)),
            ASCII_CHARS.length - 1
          );
          const char = charData[charIndex].char;
          if (char === ' ') continue;

          // Modulate opacity based on density
          const opacity = Math.min(
            MAX_OPACITY,
            MIN_OPACITY + d * (MAX_OPACITY - MIN_OPACITY)
          );
          ctx!.fillStyle = `rgba(${BASE_COLOR.r},${BASE_COLOR.g},${BASE_COLOR.b},${opacity.toFixed(2)})`;
          ctx!.fillText(char, i * cellSize, j * cellSize);
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    }

    animFrameRef.current = requestAnimationFrame(animate);

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove);

    // Debounced resize handler (200ms)
    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initSimulation();
        lowFpsCountRef.current = 0; // Reset performance counter on resize
      }, 200);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, [handleMouseMove]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{
          width: '100vw',
          height: '100vh',
          zIndex: -10,
        }}
      />
      {/* CSS-only fallback shown when Canvas performance drops below threshold */}
      <div
        ref={fallbackRef}
        className="fixed inset-0 pointer-events-none"
        style={{
          display: 'none',
          background: FALLBACK_GRADIENT,
          zIndex: -10,
        }}
      />
    </>
  );
}
