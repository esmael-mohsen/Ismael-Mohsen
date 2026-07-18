import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProjectBySlug, getStaticProjectSlugs } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import { asset } from "@/lib/asset";
import { ProjectHero } from "@/components/project/ProjectHero";
import { ProjectOverview } from "@/components/project/ProjectOverview";
import { ProjectFeatures } from "@/components/project/ProjectFeatures";
import { ProjectStack } from "@/components/project/ProjectStack";
import { ProjectGallery } from "@/components/project/ProjectGallery";
import { ProjectNavigation } from "@/components/project/ProjectNavigation";
import { DeviceFrame } from "@/components/shared/DeviceFrame";
import { Calendar, Cpu, User, ExternalLink } from "lucide-react";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      url: `${siteConfig.url}/projects/${project.slug}`,
      images: [{ url: project.images.cover, alt: project.title }],
    },
  };
}

export async function generateStaticParams() {
  return getStaticProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const isSystems = project.type === "engineering-highlight";
  const isDesktop =
    project.category === "Desktop Application" ||
    project.category === "Systems Engineering";
  const deviceType = isDesktop ? "desktop" : "mobile";

  return (
    <article className="pb-24">
      <ProjectHero project={project} />

      {/* Device visual */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <DeviceFrame
          type={deviceType}
          fallbackImage={asset(project.images.cover)}
          className="my-8"
        />
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Main narrative */}
        <div className="order-2 space-y-16 lg:order-1 lg:col-span-8">
          <ProjectOverview project={project} />
          <ProjectFeatures project={project} />
          <ProjectStack project={project} />
          <ProjectGallery project={project} />
          <ProjectNavigation currentSlug={project.slug} />
        </div>

        {/* Sticky spec sidebar */}
        <aside className="order-1 lg:order-2 lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-6 rounded-2xl border border-hairline bg-surface/60 p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
              Project specs
            </h2>

            <dl className="space-y-3.5 text-sm">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <dt className="flex items-center gap-2 text-ink-faint">
                  <Calendar className="h-3.5 w-3.5" /> Year
                </dt>
                <dd className="font-medium text-ink">{project.year}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <dt className="flex items-center gap-2 text-ink-faint">
                  <Cpu className="h-3.5 w-3.5" /> Engine
                </dt>
                <dd className="font-medium text-ink">
                  {isSystems ? "Embedded / C++" : "Flutter"}
                </dd>
              </div>
              <div className="space-y-1.5 border-b border-hairline pb-3">
                <dt className="flex items-center gap-2 text-ink-faint">
                  <User className="h-3.5 w-3.5" /> Role
                </dt>
                <dd className="text-sm leading-relaxed text-ink-muted">
                  {project.role}
                </dd>
              </div>
            </dl>

            {(project.links.github || project.links.demo) && (
              <div className="flex flex-col gap-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View repository
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-[oklch(0.05_0.02_220)] transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live preview
                  </a>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </article>
  );
}
