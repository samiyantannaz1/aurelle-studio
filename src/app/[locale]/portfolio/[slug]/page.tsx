import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getPortfolioProject, portfolioProjects } from "@/data/portfolio/projects";
import ProjectHero from "@/components/portfolio-detail/ProjectHero";
import ProjectCredits from "@/components/portfolio-detail/ProjectCredits";
import EditorialImagePair from "@/components/portfolio-detail/EditorialImagePair";
import FullWidthImage from "@/components/portfolio-detail/FullWidthImage";
import EditorialText from "@/components/portfolio-detail/EditorialText";
import StaggeredImageGrid from "@/components/portfolio-detail/StaggeredImageGrid";
import ProjectGallery from "@/components/portfolio-detail/ProjectGallery";
import PhotographerCTA from "@/components/portfolio-detail/PhotographerCTA";
import HomeInstagram from "@/components/home/HomeInstagram";

export function generateStaticParams() {
  return Object.keys(portfolioProjects).map((slug) => ({
    slug,
  }));
}
type ProjectPageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { locale, slug } = await params;

  const activeLocale = locale === "fa" ? "fa" : "en";
  const project = getPortfolioProject(slug, activeLocale);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <ProjectHero project={project} />
      <ProjectCredits project={project} />
      {project.editorial.length >= 2 && (
        <EditorialImagePair project={project} />
      )}
      <FullWidthImage project={project} />
      <EditorialText project={project} />
      <StaggeredImageGrid project={project} />
      <ProjectGallery project={project} locale={activeLocale} />
      <PhotographerCTA />
      <HomeInstagram />
    </main>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={null}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}