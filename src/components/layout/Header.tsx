'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

const name = 'Ricky Yuan';

// Navigation links
const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// Letter bounce animation config (PF-08: Josh Comeau style)
const letterBounce = {
  whileHover: {
    y: [0, -8, 0],
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo with per-letter bounce animation */}
        <Link href="/" className="flex items-center">
          {name.split('').map((letter, index) => (
            <motion.span
              key={index}
              className="inline-block text-lg font-bold text-slate-50"
              {...letterBounce}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </Link>

        {/* Navigation links */}
        <nav className="flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm text-slate-300 transition-colors hover:text-slate-50"
            >
              {link.label}
              {/* Underline hover effect */}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-slate-50 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
