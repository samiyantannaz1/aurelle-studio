"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

const heroImages = [
  "/aurelle-studio/images/portfolio-page/hero/hero-1.webp",
  "/aurelle-studio/images/portfolio-page/hero/hero-2.webp",
  "/aurelle-studio/images/portfolio-page/hero/hero-3.webp",
];

export default function PortfolioHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = useTranslations("portfolio.intro");
  const locale = useLocale();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      dir={locale === "fa" ? "rtl" : "ltr"}
      className="relative h-[130svh] min-h-[900px] max-h-[1400px] w-full overflow-hidden bg-[#24201e] max-md:h-[110svh] max-md:min-h-[680px]"
    >
      {heroImages.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
            activeIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`Aurelle Studio wedding photography ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center text-white">

          <h1 className="mb-7 font-serif text-6xl font-light tracking-[0.12em] md:text-8xl lg:text-9xl">
            {t("title")}
          </h1>

          <p className="max-w-[680px] font-serif text-base font-light leading-[2] text-white/90 md:text-xl lg:text-2xl">
            {t("line1")}
            <br />
            {t("line2")}
            <br />
            {t("line3")}
          </p>


          <div className="mt-10">
            <Image
              src="/aurelle-studio/images/about/about-signature.svg"
              alt="Aurelle Studio signature"
              width={180}
              height={70}
              className="h-auto w-[130px] opacity-90 md:w-[165px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}