"use client";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

export default function PhotographerCTA() {
  return (
    <section className="w-full bg-white px-5 py-24 md:px-12 md:py-36 lg:px-20">

      <div className="mx-auto max-w-[1300px]">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mx-auto max-w-5xl text-center font-serif text-4xl leading-[1.25] tracking-wide text-[#24201e] md:text-6xl lg:text-7xl"
        >
          ONE-OF-A-KIND IMAGES,
          <br />
          CAPTURED WITH SOUL.
        </motion.h2>

        {/* Description */}
        <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-8 text-[#77716b] md:text-base">
          Weâ€™d love to hear more about your upcoming adventure.
          Letâ€™s create something beautiful together.
        </p>

        {/* Inquire Button */}
        <div className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-[#b69b7d] px-10 py-4 text-[10px] tracking-[0.25em] text-[#49433d] uppercase transition-all duration-300 hover:bg-[#b69b7d] hover:text-white"
          >
            Inquire
          </Link>
        </div>

        {/* Photographer Images */}
        <div className="mt-20 grid grid-cols-2 items-start gap-5 md:mt-28 md:gap-10">

          <div className="relative mt-10 aspect-[4/5] overflow-hidden md:mt-20">
            <Image
              src="/aurelle-studio/images/portfolio/fleurs-de-paris/photographer/aurelle-photographer-n1.webp"
              alt="Aurelle Studio photographer"
              fill
              sizes="(max-width: 768px) 46vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/aurelle-studio/images/portfolio/fleurs-de-paris/photographer/aurelle-photographer-n2.webp"
              alt="Aurelle Studio photography"
              fill
              sizes="(max-width: 768px) 46vw, 45vw"
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
