import fs from 'fs';
import path from 'path';
import { compileMDX } from 'next-mdx-remote/rsc';

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  description: string;
  tech: string[];
  github: string;
  image: string;
  featured: boolean;
  order: number;
}

export interface Project {
  frontmatter: ProjectFrontmatter;
  content: React.ReactElement;
}

const PROJECTS_DIR = path.join(process.cwd(), 'src/content/projects');

/**
 * Load a single project by slug from the MDX content directory.
 * Compiles MDX using next-mdx-remote/rsc for App Router server components.
 */
export async function getProjectBySlug(slug: string): Promise<Project> {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, 'utf-8');

  const { frontmatter, content } = await compileMDX<ProjectFrontmatter>({
    source,
    options: {
      parseFrontmatter: true,
    },
  });

  return { frontmatter, content };
}

/**
 * Load all projects from the MDX content directory.
 * Returns an array sorted by frontmatter.order (ascending).
 */
export async function getAllProjects(): Promise<Project[]> {
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.mdx'));

  const projects = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, '');
      return getProjectBySlug(slug);
    })
  );

  return projects.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}
