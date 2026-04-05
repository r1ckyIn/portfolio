import type { Metadata } from 'next';
import { inter, jetbrainsMono } from '@/lib/fonts';
import './globals.css';
import '@/lib/gsap-config';
import { PretextBackground } from '@/components/background/PretextBackground';
import { LenisProvider } from '@/components/providers/LenisProvider';
import { CursorFollower } from '@/components/cursor/CursorFollower';

export const metadata: Metadata = {
  title: 'Ricky Yuan | Software Engineer',
  description:
    'Full-stack developer specializing in AI, cloud computing, and modern web development.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-slate-950 text-slate-50 font-sans antialiased">
        <PretextBackground />
        <LenisProvider>
          <CursorFollower />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
