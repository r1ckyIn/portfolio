'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap-config';

interface ParallaxSectionProps {
  children: React.ReactNode;
  /** Parallax speed factor (0 = no movement, 0.5 = moderate, 1 = full scroll distance) */
  speed?: number;
  className?: string;
}

/**
 * Lando Norris-style depth scroll wrapper (PF-05).
 *
 * Wraps a section with GSAP ScrollTrigger-driven parallax Y translation.
 * Different sections get different speed values for depth layering:
 *   - Foreground content: speed=0.5 (moves more, appears closer)
 *   - Background elements: speed=0.15 (moves less, appears farther)
 *
 * Uses scrub: true for smooth scroll-linked animation via Lenis.
 */
export function ParallaxSection({
  children,
  speed = 0.3,
  className = '',
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Force ScrollTrigger to recognize Lenis scroll updates
      ScrollTrigger.refresh();

      gsap.to(sectionRef.current, {
        y: () => -window.innerHeight * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <div
      ref={sectionRef}
      className={className}
      style={{ willChange: 'transform' }}
    >
      {children}
    </div>
  );
}
