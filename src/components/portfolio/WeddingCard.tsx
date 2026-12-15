import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { PortfolioProject } from "@/data/portfolio/projects";

type WeddingCardProps = {
  project: PortfolioProject;
  index: number;
  locale?: "en" | "fa";
};

export default function WeddingCard({
  project,
  index,
  locale = "en",
}: WeddingCardProps) {
  const isPersian = locale === "fa";

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={`group block ${
        index % 2 === 1 ? "lg:mt-20" : ""
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e1d9]">
        <Image
          src={project.hero}
          alt={`${project.name} — ${project.location}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
      </div>

      <div className="flex items-end justify-between gap-4 pt-5">
        <div>
          <h3 className="font-serif text-2xl font-normal text-white transition-colors duration-300 group-hover:text-[#c5ad96] md:text-3xl">
            {project.name}
          </h3>

          <p className="mt-2 text-[10px] tracking-[0.18em] text-white/55 md:text-[11px]">
            {project.location.toUpperCase()}
          </p>
        </div>

        <span className="pb-1 font-serif text-xl italic text-[#c5ad96] transition-transform duration-300 group-hover:translate-x-1">
          {isPersian ? "مشاهده گالری" : "View Gallery"}
        </span>
      </div>
    </Link>
  );
}