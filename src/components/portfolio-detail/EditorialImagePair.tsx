import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio/projects";

type EditorialImagePairProps = {
  project: PortfolioProject;
};

export default function EditorialImagePair({
  project,
}: EditorialImagePairProps) {
  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-20 md:px-12 md:py-32 lg:px-20">

      <div className="relative mx-auto max-w-[1250px] min-h-[420px] md:min-h-[850px]">

        {/* Right Image - Upper */}
        <div className="relative z-10 ml-auto w-[78%] md:w-[62%]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={project.editorial[0]}
              alt={`${project.name} editorial photograph 1`}
              fill
              sizes="(max-width: 768px) 78vw, 62vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Left Image - Lower */}
        <div className="absolute bottom-0 left-0 z-20 w-[72%] md:w-[55%]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={project.editorial[1]}
              alt={`${project.name} editorial photograph 2`}
              fill
              sizes="(max-width: 768px) 72vw, 55vw"
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}