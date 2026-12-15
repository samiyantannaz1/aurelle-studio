// import type { PortfolioProject } from "@/data/portfolio/projects";

// type FullWidthImageProps = {
//   project: PortfolioProject;
// };

// export default function FullWidthImage({
//   project,
// }: FullWidthImageProps) {
//   return (
//     <section className="relative isolate h-[55vh] min-h-[400px] max-h-[850px] w-full overflow-hidden md:h-[75vh]">

//       {/* Fixed Background Image */}
//       <div
//         aria-hidden="true"
//         className="absolute inset-0 bg-fixed bg-cover bg-center"
//         style={{
//           backgroundImage: `url('${project.fullWidth}')`,
//         }}
//       />

//     </section>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioProject } from "@/data/portfolio/projects";

type FullWidthImageProps = {
  project: PortfolioProject;
};

export default function FullWidthImage({
  project,
}: FullWidthImageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "600px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate h-[55vh] min-h-[400px] max-h-[850px] w-full overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: isNearViewport
            ? `url("${project.fullWidth}")`
            : "none",
        }}
      />
    </section>
  );
}
