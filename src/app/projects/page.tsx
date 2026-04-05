import { getAllProjects } from '@/lib/projects';
import { TextReveal } from '@/components/animations/TextReveal';
import { ProjectCard } from '@/components/projects/ProjectCard';

/**
 * Projects listing page.
 * Server component displaying all projects in a responsive grid.
 */
export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <main className="min-h-screen px-6 md:px-20 py-32">
      <div className="max-w-5xl mx-auto">
        <TextReveal>
          <h1 className="text-4xl md:text-6xl font-bold mb-16">Projects</h1>
        </TextReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.frontmatter.slug}
              title={project.frontmatter.title}
              slug={project.frontmatter.slug}
              description={project.frontmatter.description}
              tech={project.frontmatter.tech}
              image={project.frontmatter.image}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
