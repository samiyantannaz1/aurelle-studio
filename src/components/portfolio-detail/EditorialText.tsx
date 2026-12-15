"use client";

import { motion } from "framer-motion";
import type { PortfolioProject } from "@/data/portfolio/projects";

type EditorialTextProps = {
  project: PortfolioProject;
};

export default function EditorialText({ project }: EditorialTextProps) {
  return (
    <section className="w-full bg-white px-6 py-24 md:py-36">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mx-auto max-w-4xl text-center"
      >
        <span className="mb-8 block text-[10px] tracking-[0.3em] text-[#b69b7d] uppercase">
          {project.editorialLabel}
        </span>

        <h2 className="font-serif text-3xl leading-[1.5] text-[#24201e] md:text-5xl lg:text-6xl">
          {project.editorialTitle}
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#77716b] md:text-base md:leading-9">
          {project.editorialDescription}
        </p>
      </motion.div>

    </section>
  );
}