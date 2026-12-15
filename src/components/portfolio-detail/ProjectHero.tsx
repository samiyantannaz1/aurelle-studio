"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { PortfolioProject } from "@/data/portfolio/projects";

type ProjectHeroProps = {
  project: PortfolioProject;
};

export default function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="relative h-screen min-h-[650px] w-full overflow-hidden bg-[#e8e1d8]">
      <Image
        src={project.heroMobile}
        alt={project.name}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center md:hidden"
      />

      <Image
        src={project.hero}
        alt={project.name}
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center md:block"
      />

      <div className="absolute inset-0 bg-black/15" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl font-serif text-4xl leading-tight md:text-6xl lg:text-7xl"
        >
          {project.heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 text-[10px] tracking-[0.3em] uppercase md:text-xs"
        >
          {project.location}
        </motion.p>
      </div>
    </section>
  );
}