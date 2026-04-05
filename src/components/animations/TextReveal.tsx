'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap-config';

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before the reveal animation starts (seconds) */
  delay?: number;
}

/**
 * Lando Norris-style text reveal animation (PF-04).
 *
 * A colored overlay sweeps left-to-right (progress bar),
 * then slides away to reveal the text beneath.
 *
 * Uses GSAP timeline + ScrollTrigger with clip-path animation.
 * Triggers once when element enters viewport at 80% scroll position.
 */
export function TextReveal({
  children,
  className = '',
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !overlayRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Phase 1: overlay sweeps right (progress bar covering text)
      tl.fromTo(
        overlayRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.5,
          ease: 'power2.inOut',
          delay: delay,
        }
      )
        // Phase 2: overlay slides away right (revealing text)
        .to(overlayRef.current, {
          clipPath: 'inset(0 0% 0 100%)',
          duration: 0.3,
          ease: 'power2.in',
        });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {children}
      {/* Overlay that performs the sweep reveal animation */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-slate-200"
        style={{ clipPath: 'inset(0 100% 0 0)' }}
      />
    </div>
  );
}
