import { projects, Project } from "@/data/projects";

/**
 * Returns all public projects (visibility === "public").
 */
export function getPublicProjects(): Project[] {
  return projects.filter((p) => p.visibility === "public");
}

/**
 * Returns featured public projects.
 */
export function getFeaturedProjects(): Project[] {
  return getPublicProjects().filter((p) => p.featured);
}

/**
 * Finds a public project by its slug, or returns undefined if not found.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return getPublicProjects().find((p) => p.slug === slug);
}

/**
 * Returns public projects categorized as secondary engineering highlights.
 */
export function getEngineeringHighlights(): Project[] {
  return getPublicProjects().filter(
    (p) => p.category.toLowerCase().includes("secondary") || p.type === "engineering-highlight"
  );
}

/**
 * Returns all public projects sorted by priority ascending.
 */
export function getVisibleProjectsSorted(): Project[] {
  return getPublicProjects().sort((a, b) => a.priority - b.priority);
}

/**
 * Returns the list of public slugs for static HTML export generations.
 */
export function getStaticProjectSlugs(): string[] {
  return getPublicProjects().map((p) => p.slug);
}
