import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  SITE_CONFIG,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/portfolio";
import { CaseStudyView } from "@/components/CaseStudyView";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Case Study — ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: `${project.title} — ${SITE_CONFIG.name}`,
    description: project.description,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.id);

  return (
    <CaseStudyView
      project={project}
      prev={prev}
      next={next}
      total={PROJECTS.length}
    />
  );
}
