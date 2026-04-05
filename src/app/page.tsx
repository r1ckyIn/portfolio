import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TextReveal } from '@/components/animations/TextReveal';
import { ParallaxSection } from '@/components/animations/ParallaxSection';
import { ProjectList } from '@/components/projects/ProjectList';
import { getAllProjects } from '@/lib/projects';

export default async function Home() {
  const projects = await getAllProjects();
  const projectData = projects.map((p) => ({
    title: p.frontmatter.title,
    slug: p.frontmatter.slug,
    description: p.frontmatter.description,
    tech: p.frontmatter.tech,
    image: p.frontmatter.image,
  }));

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <ParallaxSection speed={0.2} className="h-screen flex flex-col items-center justify-center px-6">
          <TextReveal>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
              Ricky Yuan
            </h1>
          </TextReveal>
          <TextReveal delay={0.3} className="mt-6">
            <p className="text-xl md:text-2xl text-slate-400 font-mono">
              Software Engineer / Cloud &amp; AI
            </p>
          </TextReveal>
        </ParallaxSection>

        {/* About Section */}
        <ParallaxSection speed={0.35} className="min-h-screen flex items-center px-6 md:px-20">
          <div className="max-w-3xl mx-auto">
            <TextReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">About</h2>
            </TextReveal>
            <TextReveal delay={0.15}>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                I&apos;m a Computer Science and Mathematics student at the University of Sydney,
                building full-stack applications with a focus on AI integration and cloud infrastructure.
              </p>
            </TextReveal>
            <TextReveal delay={0.3}>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mt-6">
                Previously shipped a 9-state order engine processing 500+ monthly orders at U2 Living,
                trained 300+ students as IBM Z Student Ambassador, and built open-source tools
                with FastAPI, Next.js, and Supabase.
              </p>
            </TextReveal>

            {/* Skills */}
            <TextReveal delay={0.4}>
              <div className="mt-12 space-y-6">
                <div>
                  <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-3">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'TypeScript', 'Java', 'Go'].map((skill) => (
                      <span key={skill} className="text-sm px-3 py-1 rounded-full border border-slate-700 text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-3">Frameworks</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js', 'NestJS', 'FastAPI', 'React'].map((skill) => (
                      <span key={skill} className="text-sm px-3 py-1 rounded-full border border-slate-700 text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-3">Cloud &amp; DevOps</h3>
                  <div className="flex flex-wrap gap-2">
                    {['AWS', 'Docker', 'CI/CD', 'Vercel'].map((skill) => (
                      <span key={skill} className="text-sm px-3 py-1 rounded-full border border-slate-700 text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider mb-3">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {['AWS SAA-C03', 'IBM Z', 'Harvard CS50 Python', 'Anthropic MCP'].map((cert) => (
                      <span key={cert} className="text-sm px-3 py-1 rounded-full border border-slate-600 text-slate-200 bg-slate-800/50">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TextReveal>
          </div>
        </ParallaxSection>

        {/* Projects Section (PF-09 Sharlee-style hover preview) */}
        <ParallaxSection speed={0.3} className="min-h-screen flex items-center px-6 md:px-20 py-32">
          <div className="max-w-5xl mx-auto w-full">
            <TextReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-16">
                Featured Projects
              </h2>
            </TextReveal>
            <TextReveal delay={0.15}>
              <ProjectList projects={projectData} />
            </TextReveal>
          </div>
        </ParallaxSection>

        {/* Contact Section */}
        <ParallaxSection speed={0.15} className="min-h-[60vh] flex items-center justify-center px-6 py-32">
          <div className="text-center">
            <TextReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Get in Touch</h2>
            </TextReveal>
            <TextReveal delay={0.15}>
              <p className="text-lg text-slate-400 max-w-lg mx-auto mb-12">
                Open to internship and part-time opportunities in software engineering,
                cloud computing, and AI.
              </p>
            </TextReveal>
            <TextReveal delay={0.25}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a
                  href="mailto:rickyqin919@gmail.com"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-slate-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  rickyqin919@gmail.com
                </a>
                <a
                  href="https://github.com/r1ckyIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-slate-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  github.com/r1ckyIn
                </a>
                <a
                  href="https://linkedin.com/in/rickyyyyy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-slate-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </TextReveal>
          </div>
        </ParallaxSection>
      </main>
      <Footer />
    </>
  );
}
