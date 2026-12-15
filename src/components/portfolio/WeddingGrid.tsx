import { getPortfolioProjects } from "@/data/portfolio/projects";
import WeddingCard from "./WeddingCard";

type WeddingGridProps = {
  locale?: "en" | "fa";
};

export default function WeddingGrid({ locale = "en" }: WeddingGridProps) {
  const projects = getPortfolioProjects(locale);
  const isPersian = locale === "fa";

  return (
    <section
      dir={isPersian ? "rtl" : "ltr"}
      className="bg-[#24201e] px-6 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex items-center justify-between border-b border-white/15 pb-6">
          <p className="text-[10px] tracking-[0.3em] text-[#c5ad96] md:text-xs">
            {isPersian ? "مجموعه منتخب" : "SELECTED CELEBRATIONS"}
          </p>

          <p className="text-[10px] tracking-[0.2em] text-white/50 md:text-xs">
            {String(projects.length).padStart(2, "0")}{" "}
            {isPersian ? "مراسم" : "STORIES"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-24">
          {projects.map((project, index) => (
            <WeddingCard
              key={project.slug}
              project={project}
              index={index}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}