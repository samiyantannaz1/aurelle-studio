
"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function HomePortfolio() {
  const t = useTranslations("home.portfolio");

  return (
    <section className="home-portfolio">
      {/* PORTFOLIO HEADING */}
      <div className="home-portfolio__heading">
        <p className="home-portfolio__eyebrow">{t("eyebrow")}</p>
        <h2>{t("title")}</h2>
      </div>

      {/* TOP PORTFOLIO IMAGES */}
      <div className="home-portfolio__top">
        <Link
          href="/portfolio?category=weddings"
          className="home-portfolio__item"
        >
          <div className="home-portfolio__image home-portfolio__image--portrait">
            <Image
              src="/aurelle-studio/images/home/portfolio/aurelle-portfolio-1.webp"
              alt="Aurelle Studio wedding photography"
              fill
              sizes="(max-width: 768px) 90vw, 42vw"
            />
            <span>{t("weddings")}</span>
          </div>
        </Link>

        <Link
          href="/portfolio?category=portraits"
          className="home-portfolio__item"
        >
          <div className="home-portfolio__image home-portfolio__image--portrait">
            <Image
              src="/aurelle-studio/images/home/portfolio/aurelle-portfolio-2.webp"
              alt="Aurelle Studio portrait photography"
              fill
              sizes="(max-width: 768px) 90vw, 42vw"
            />
            <span>{t("portraits")}</span>
          </div>
        </Link>
      </div>

      {/* WIDE EDITORIAL IMAGE */}
      <Link
        href="/portfolio?category=editorial"
        className="home-portfolio__wide"
      >
        <div className="home-portfolio__image home-portfolio__image--landscape">
          <Image
            src="/aurelle-studio/images/home/portfolio/aurelle-portfolio-3.webp"
            alt="Aurelle Studio editorial photography"
            fill
            sizes="(max-width: 768px) 90vw, 88vw"
          />
          <span>{t("editorial")}</span>
        </div>
      </Link>

      {/* VIEW FULL PORTFOLIO */}
      <div className="home-portfolio__footer">
        <Link href="/portfolio" className="home-portfolio__button">
          {t("button")}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
