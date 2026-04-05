'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';

interface ProjectData {
  title: string;
  slug: string;
  description: string;
  tech: string[];
  image: string;
}

interface ProjectListProps {
  projects: ProjectData[];
}

/**
 * Sharlee-style project list with hover preview (PF-09).
 *
 * Left column: preview image that crossfades on hover.
 * Right column: project names with descriptions and tech badges.
 * Hover triggers image switch via AnimatePresence crossfade.
 */
export function ProjectList({ projects }: ProjectListProps) {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 w-full">
      {/* Left: Preview Image */}
      <div className="relative w-full lg:w-1/2 aspect-video rounded-lg overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={activeProject.image}
              alt={activeProject.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right: Project List */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-8">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block"
            onMouseEnter={() => setActiveProject(project)}
          >
            <h3
              className={`text-2xl md:text-3xl font-bold transition-colors duration-200 relative inline-block ${
                activeProject.slug === project.slug
                  ? 'text-slate-50'
                  : 'text-slate-500'
              }`}
            >
              {project.title}
              {/* Underline animation on hover */}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-slate-200 transition-all duration-300 group-hover:w-full" />
            </h3>
            <p
              className={`mt-2 text-sm transition-colors duration-200 ${
                activeProject.slug === project.slug
                  ? 'text-slate-400'
                  : 'text-slate-600'
              }`}
            >
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className={`text-xs px-2 py-1 rounded-full border transition-colors duration-200 ${
                    activeProject.slug === project.slug
                      ? 'border-slate-600 text-slate-400'
                      : 'border-slate-800 text-slate-600'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
