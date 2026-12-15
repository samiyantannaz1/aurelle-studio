import type { PortfolioProject } from "@/data/portfolio/projects";

type ProjectCreditsProps = {
  project: PortfolioProject;
};

export default function ProjectCredits({ project }: ProjectCreditsProps) {
  const credits = project.credits ?? [];
  const hasAbout = Boolean(project.aboutTitle && project.aboutDescription);
  const hasFeaturedIn = Boolean(project.featuredIn?.length);
  const testimonial = project.testimonial;

  if (!credits.length && !hasAbout && !hasFeaturedIn && !testimonial) {
    return null;
  }

  return (
    <section className="w-full bg-[#f5f2ee] px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto max-w-5xl">

        {/* Project Credits */}
        {credits.length > 0 && (
          <div className="flex flex-wrap justify-center gap-x-2 gap-y-3 text-center text-[11px] leading-8 tracking-[0.04em] text-[#49433d] md:text-xs">
            {credits.map((credit, index) => (
              <span key={`${credit.label}-${credit.name}`} className="inline">
                <span className="font-medium uppercase">
                  {credit.label}
                </span>{" "}

                {credit.url ? (
                  <a
                    href={credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors duration-300 hover:text-[#b69b7d]"
                  >
                    {credit.name}
                  </a>
                ) : (
                  <span>{credit.name}</span>
                )}

                {index !== credits.length - 1 && (
                  <span className="mx-1.5">/</span>
                )}
              </span>
            ))}
          </div>
        )}

        {/* Project Description */}
        {hasAbout && (
          <div className="mx-auto mt-20 max-w-3xl text-center md:mt-28">
            <h2 className="mb-9 text-[11px] tracking-[0.22em] text-[#8c7b68] uppercase">
              {project.aboutTitle}
            </h2>

            <p className="font-serif text-lg leading-[2] text-[#49433d] md:text-xl lg:text-2xl">
              {project.aboutDescription}
            </p>

            {hasFeaturedIn && (
              <p className="mt-9 text-xs tracking-wide text-[#766c62]">
                — as featured in{" "}
                {project.featuredIn?.join(" and ")}
              </p>
            )}
          </div>
        )}

        {/* Testimonial */}
        {testimonial && (
          <div className="mx-auto mt-20 max-w-3xl text-center md:mt-28">
            <p className="font-serif text-lg leading-[2] text-[#49433d] md:text-xl lg:text-2xl">
              “{testimonial.quote}”
            </p>

            <p className="mt-9 text-xs tracking-wide text-[#766c62]">
              {testimonial.author}
              <span className="mx-2">—</span>
              {testimonial.role}
            </p>
          </div>
        )}

      </div>
    </section>
  );
}