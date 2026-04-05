'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';

interface ProjectCardProps {
  title: string;
  slug: string;
  description: string;
  tech: string[];
  image: string;
}

/**
 * Project card for the /projects listing page.
 * Shows image, title, description, and tech tags.
 * Subtle scale on hover via motion.div.
 */
export function ProjectCard({
  title,
  slug,
  description,
  tech,
  image,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="border border-slate-800 rounded-lg overflow-hidden hover:border-slate-600 transition-colors"
      >
        <div className="relative aspect-video bg-slate-900">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-slate-400 text-sm mb-4">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-full border border-slate-700 text-slate-400"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
