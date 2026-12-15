import type { PortfolioProject } from "@/data/portfolio/projects";

type FullWidthImageProps = {
  project: PortfolioProject;
};

export default function FullWidthImage({
  project,
}: FullWidthImageProps) {
  return (
    <section className="relative isolate h-[55vh] min-h-[400px] max-h-[850px] w-full overflow-hidden md:h-[75vh]">

      {/* Fixed Background Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: `url('${project.fullWidth}')`,
        }}
      />

    </section>
  );
}