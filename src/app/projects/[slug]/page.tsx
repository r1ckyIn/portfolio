import Link from 'next/link';
import { getProjectBySlug, getAllProjects } from '@/lib/projects';
import { TextReveal } from '@/components/animations/TextReveal';

/**
 * Generate static params for all project slugs at build time.
 */
export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.frontmatter.slug,
  }));
}

/**
 * Dynamic project detail page.
 * Server component that loads and renders compiled MDX content.
 * In Next.js 16, params is a Promise that must be awaited.
 */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { frontmatter, content } = await getProjectBySlug(slug);

  return (
    <main className="min-h-screen px-6 md:px-20 py-32">
      <div className="max-w-3xl mx-auto">
        {/* Back navigation */}
        <Link
          href="/projects"
          className="inline-flex items-center text-slate-400 hover:text-slate-200 transition-colors mb-12 group"
        >
          <svg
            className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Projects
        </Link>

        {/* Project heading */}
        <TextReveal>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {frontmatter.title}
          </h1>
        </TextReveal>

        <TextReveal delay={0.15}>
          <p className="text-lg text-slate-400 mb-4">
            {frontmatter.description}
          </p>
        </TextReveal>

        {/* Tech stack badges */}
        <TextReveal delay={0.25}>
          <div className="flex flex-wrap gap-2 mb-8">
            {frontmatter.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-full border border-slate-700 text-slate-400"
              >
                {t}
              </span>
            ))}
          </div>
        </TextReveal>

        {/* GitHub link */}
        {frontmatter.github && (
          <TextReveal delay={0.3}>
            <a
              href={frontmatter.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-slate-400 hover:text-slate-200 transition-colors mb-12"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              View on GitHub
            </a>
          </TextReveal>
        )}

        {/* MDX content */}
        <article className="prose prose-invert prose-slate max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-p:text-slate-300 prose-p:leading-relaxed prose-li:text-slate-300 prose-strong:text-slate-200 prose-ul:space-y-1">
          {content}
        </article>
      </div>
    </main>
  );
}
