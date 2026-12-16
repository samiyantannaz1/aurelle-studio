
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";

const weddings = [
  {
    id: 1,
    background: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-1-bg.webp",
    left: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-1-left.webp",
    right: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-1-right.webp",
    subtitleKey: "maldivesSubtitle",
    titleKey: "maldivesTitle",
    slug: "maldives-wedding",
  },
  {
    id: 2,
    background: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-2-bg.webp",
    left: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-2-left.webp",
    right: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-2-right.webp",
    subtitleKey: "tuscanySubtitle",
    titleKey: "tuscanyTitle",
    slug: "tuscan-wedding",
  },
  {
    id: 3,
    background: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-3-bg.webp",
    left: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-3-left.webp",
    right: "/aurelle-studio/images/home/featured-weddings/aurelle-featured-wedding-3-right.webp",
    subtitleKey: "parisSubtitle",
    titleKey: "parisTitle",
    slug: "fleurs-de-paris",
  },
] as const;

export default function HomeFeaturedWeddings() {
  const t = useTranslations("home.featured");
  const [activeIndex, setActiveIndex] = useState(0);

  const activeWedding = weddings[activeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % weddings.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const changeSlide = (direction: number) => {
    setActiveIndex(
      (current) =>
        (current + direction + weddings.length) % weddings.length
    );
  };

  return (
    <section className="home-featured-weddings">

      {/* Section Heading */}
      <div className="home-featured-weddings__heading">
        <h2 data-reveal>
          {t("heading")}
        </h2>

        <p data-reveal data-reveal-delay="1">
          {t("description")}
        </p>
      </div>

      {/* Wedding Slider */}
      <div className="featured-weddings">

        {/* Background Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${activeWedding.id}`}
            className="featured-weddings__background"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
          >
            <Image
              src={activeWedding.background}
              alt="Wedding venue"
              fill
              priority
              sizes="100vw"
              className="featured-weddings__bg-image"
            />
          </motion.div>
        </AnimatePresence>

        <div className="featured-weddings__overlay" />

        <div className="featured-weddings__inner">

          {/* Left Image - Bottom */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`left-${activeWedding.id}`}
              className="featured-weddings__image featured-weddings__image--left"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9 }}
            >
              <Image
                src={activeWedding.left}
                alt="Wedding editorial photography"
                fill
                sizes="(max-width: 768px) 38vw, 28vw"
                className="featured-weddings__foreground-image"
              />
            </motion.div>
          </AnimatePresence>

          {/* Center Content */}
          <div className="featured-weddings__content">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${activeWedding.id}`}
                className="featured-weddings__text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7 }}
              >
                <span className="featured-weddings__eyebrow">
                  {t("eyebrow")}
                </span>

                <p className="featured-weddings__subtitle">
                  {t(activeWedding.subtitleKey)}
                </p>

                <h3 className="featured-weddings__title">
                  {t(activeWedding.titleKey)}
                </h3>

                <Link
                  href={`/portfolio/${activeWedding.slug}`}
                  className="featured-weddings__button"
                >
                  {t("viewWedding")}
                  <span aria-hidden="true">↗</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Image - Top */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`right-${activeWedding.id}`}
              className="featured-weddings__image featured-weddings__image--right"
              initial={{ opacity: 0, y: -35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.9 }}
            >
              <Image
                src={activeWedding.right}
                alt="Bride and groom portrait"
                fill
                sizes="(max-width: 768px) 34vw, 25vw"
                className="featured-weddings__foreground-image"
              />
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Slider Controls */}
        <div className="featured-weddings__controls">

          <button
            type="button"
            onClick={() => changeSlide(-1)}
            aria-label={t("previous")}
          >
            ←
          </button>

          <div className="featured-weddings__pagination">
            {weddings.map((wedding, index) => (
              <button
                key={wedding.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${t("goToWedding")} ${index + 1}`}
                className={activeIndex === index ? "is-active" : ""}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => changeSlide(1)}
            aria-label={t("next")}
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
}
