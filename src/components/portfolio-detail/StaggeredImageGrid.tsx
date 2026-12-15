import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio/projects";

type StaggeredImageGridProps = {
  project: PortfolioProject;
};

export default function StaggeredImageGrid({
  project,
}: StaggeredImageGridProps) {
  return (
    <section className="w-full bg-white px-5 py-20 md:px-12 md:py-32 lg:px-20">
      <div className="mx-auto grid max-w-[1250px] grid-cols-2 gap-x-4 gap-y-12 md:gap-x-10 md:gap-y-24">

        {project.staggered.map((src, index) => (
          <div
            key={src}
            className={`relative w-full overflow-hidden ${
              index % 2 === 0
                ? "translate-y-0"
                : "translate-y-10 md:translate-y-20"
            }`}
          >
            <div className="relative aspect-[3/4]">
              <Image
                src={src}
                alt={`${project.name} bridal editorial portrait ${index + 1}`}
                fill
                sizes="(max-width: 768px) 46vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}