'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

// Social link hover animation config (PF-07: Josh Comeau style micro-animations)
const socialHover = {
  whileHover: { y: -3, scale: 1.1 },
  transition: { type: 'spring' as const, stiffness: 400, damping: 10 },
};

// Navigation links (echo header)
const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// Social links with inline SVG icons
const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/r1ckyIn',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/ricky-yuan',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:rickyqin919@gmail.com',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative bg-slate-900">
      {/* SVG wave layers (PF-07: layered waves for depth) */}
      <div className="absolute top-0 left-0 w-full -translate-y-full">
        {/* Wave 1: lightest, back layer */}
        <svg
          className="relative block w-full text-slate-800/50"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ height: '60px' }}
        >
          <path
            d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>

        {/* Wave 2: medium, middle layer */}
        <svg
          className="absolute bottom-0 left-0 block w-full text-slate-900/75"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ height: '50px' }}
        >
          <path
            d="M0,80 C150,40 350,100 600,60 C850,20 1050,90 1200,50 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>

        {/* Wave 3: darkest, front layer (seamless transition to footer bg) */}
        <svg
          className="absolute bottom-0 left-0 block w-full text-slate-950"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ height: '40px' }}
        >
          <path
            d="M0,90 C300,60 600,110 900,70 C1050,50 1150,80 1200,65 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Footer content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Social links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-50">
              Connect
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={
                    social.href.startsWith('mailto')
                      ? undefined
                      : 'noopener noreferrer'
                  }
                  className="text-slate-400 transition-colors hover:text-slate-50"
                  aria-label={social.label}
                  {...socialHover}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-50">
              Navigate
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-slate-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-50">
              Get in Touch
            </h3>
            <a
              href="mailto:rickyqin919@gmail.com"
              className="text-sm text-slate-400 transition-colors hover:text-slate-50"
            >
              rickyqin919@gmail.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-400">
            &copy; 2026 Ricky Yuan. Built with Next.js + Pretext.
          </p>
        </div>
      </div>
    </footer>
  );
}
