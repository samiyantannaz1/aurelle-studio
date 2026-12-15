
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { PortfolioProject } from "@/data/portfolio/projects";

type ProjectGalleryProps = {
  project: PortfolioProject;
  locale?: "en" | "fa";
};

const imagesPerSlide = 3;

export default function ProjectGallery({
  project,
  locale = "en",
}: ProjectGalleryProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentMobileImage, setCurrentMobileImage] = useState(0);

  const mobileSliderRef = useRef<HTMLDivElement>(null);

  const isPersian = locale === "fa";
  const totalImages = project.gallery.length;
  const totalSlides = Math.ceil(totalImages / imagesPerSlide);

  // DESKTOP: Three images per slide

  const nextDesktopSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const previousDesktopSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const visibleDesktopImages = project.gallery.slice(
    currentSlide * imagesPerSlide,
    currentSlide * imagesPerSlide + imagesPerSlide
  );

  // MOBILE: One image per slide

  const goToMobileImage = (index: number) => {
    if (!mobileSliderRef.current) return;

    const slides = mobileSliderRef.current.children;
    const slide = slides[index] as HTMLElement | undefined;

    if (!slide) return;

    const container = mobileSliderRef.current;

    const left =
      slide.offsetLeft -
      (container.clientWidth - slide.clientWidth) / 2;

    container.scrollTo({
      left,
      behavior: "smooth",
    });

    setCurrentMobileImage(index);
  };

  const nextMobileImage = () => {
    goToMobileImage((currentMobileImage + 1) % totalImages);
  };

  const previousMobileImage = () => {
    goToMobileImage(
      (currentMobileImage - 1 + totalImages) % totalImages
    );
  };

  const handleMobileScroll = () => {
    if (!mobileSliderRef.current) return;

    const container = mobileSliderRef.current;
    const center = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    Array.from(container.children).forEach((child, index) => {
      const slide = child as HTMLElement;
      const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
      const distance = Math.abs(center - slideCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCurrentMobileImage(closestIndex);
  };

  if (totalImages === 0) return null;

  return (
    <section
      dir={isPersian ? "rtl" : "ltr"}
      className="w-full overflow-hidden bg-[#f5f2ee] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION HEADING */}

        <div className="mb-10 flex items-end justify-between px-5 md:px-12 lg:px-20">
          <div>
            <span className="text-[10px] tracking-[0.25em] text-[#b69b7d] uppercase">
              {isPersian ? "مجموعه تصاویر" : "The Collection"}
            </span>

            <h2 className="mt-3 font-serif text-3xl text-[#24201e] md:text-5xl">
              {isPersian ? "نگاهی نزدیک‌تر" : "A Closer Look"}
            </h2>
          </div>

          {/* MOBILE COUNTER */}

          <p className="text-[10px] tracking-wider text-[#77716b] md:hidden">
            {String(currentMobileImage + 1).padStart(2, "0")} /{" "}
            {String(totalImages).padStart(2, "0")}
          </p>

          {/* DESKTOP COUNTER */}

          <p className="hidden text-[10px] tracking-wider text-[#77716b] md:block md:text-xs">
            {String(currentSlide + 1).padStart(2, "0")} /{" "}
            {String(totalSlides).padStart(2, "0")}
          </p>
        </div>

        {/* MOBILE GALLERY */}

        <div className="md:hidden">
          <div
            ref={mobileSliderRef}
            onScroll={handleMobileScroll}
            dir="ltr"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[11%] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {project.gallery.map((src, index) => (
              <div
                key={src}
                className="relative aspect-[3/4] w-[78%] flex-none snap-center overflow-hidden bg-[#e8e1d8]"
              >
                <Image
                  src={src}
                  alt={`${project.name} - ${index + 1}`}
                  fill
                  sizes="78vw"
                  draggable={false}
                  className="select-none object-cover"
                />
              </div>
            ))}
          </div>

          {/* MOBILE CONTROLS */}

          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={previousMobileImage}
              aria-label={isPersian ? "تصویر قبلی" : "Previous image"}
              className="flex min-h-12 items-center gap-2 px-3 text-[11px] tracking-[0.12em] text-[#49433d] uppercase transition-colors hover:text-[#b69b7d]"
            >
              <span className="text-2xl">
                {isPersian ? "→" : "←"}
              </span>
              {isPersian ? "قبلی" : "Previous"}
            </button>

            <button
              type="button"
              onClick={nextMobileImage}
              aria-label={isPersian ? "تصویر بعدی" : "Next image"}
              className="flex min-h-12 items-center gap-2 px-3 text-[11px] tracking-[0.12em] text-[#49433d] uppercase transition-colors hover:text-[#b69b7d]"
            >
              {isPersian ? "بعدی" : "Next"}
              <span className="text-2xl">
                {isPersian ? "←" : "→"}
              </span>
            </button>
          </div>

          {/* MOBILE INDICATORS */}

          <div className="mt-3 flex justify-center gap-2">
            {project.gallery.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToMobileImage(index)}
                aria-label={
                  isPersian
                    ? `رفتن به تصویر ${index + 1}`
                    : `Go to image ${index + 1}`
                }
                aria-current={
                  currentMobileImage === index ? "true" : undefined
                }
                className={`flex h-7 items-center ${
                  currentMobileImage === index ? "w-8" : "w-4"
                }`}
              >
                <span
                  className={`h-[2px] w-full transition-colors ${
                    currentMobileImage === index
                      ? "bg-[#b69b7d]"
                      : "bg-[#cfc6bc]"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* DESKTOP GALLERY - ORIGINAL THREE IMAGE LAYOUT */}

        <div className="hidden md:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-3 gap-6"
            >
              {visibleDesktopImages.map((src, index) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#e8e1d8]"
                >
                  <Image
                    src={src}
                    alt={`${project.name} - ${
                      currentSlide * imagesPerSlide + index + 1
                    }`}
                    fill
                    sizes="(max-width: 1024px) 33vw, 30vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* DESKTOP CONTROLS */}

          <div className="mt-9 flex items-center justify-between">
            <button
              type="button"
              onClick={previousDesktopSlide}
              aria-label={isPersian ? "گالری قبلی" : "Previous gallery"}
              className="group flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#49433d] uppercase transition-colors hover:text-[#b69b7d] md:text-xs"
            >
              <span className="text-2xl transition-transform group-hover:-translate-x-1">
                {isPersian ? "→" : "←"}
              </span>
              {isPersian ? "قبلی" : "Previous"}
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={
                    isPersian
                      ? `رفتن به اسلاید ${index + 1}`
                      : `Go to slide ${index + 1}`
                  }
                  aria-current={
                    currentSlide === index ? "true" : undefined
                  }
                  className={`h-[2px] transition-all duration-300 ${
                    currentSlide === index
                      ? "w-8 bg-[#b69b7d]"
                      : "w-4 bg-[#cfc6bc] hover:bg-[#b69b7d]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextDesktopSlide}
              aria-label={isPersian ? "گالری بعدی" : "Next gallery"}
              className="group flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#49433d] uppercase transition-colors hover:text-[#b69b7d] md:text-xs"
            >
              {isPersian ? "بعدی" : "Next"}
              <span className="text-2xl transition-transform group-hover:translate-x-1">
                {isPersian ? "←" : "→"}
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
