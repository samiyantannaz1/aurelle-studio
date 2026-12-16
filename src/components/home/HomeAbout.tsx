
"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function HomeAbout() {
  const t = useTranslations("home.about");

  return (
    <section className="home-about">
      <div className="home-about__inner">

        {/* TOP RIGHT IMAGE */}
        <div
          className="home-about__image-top"
          data-reveal="fade"
        >
          <Image
            src="/aurelle-studio/images/home/about/aurelle-about-n1.webp"
            alt="Aurelle Studio portrait photography"
            width={650}
            height={850}
            sizes="(max-width: 768px) 85vw, 40vw"
          />
        </div>

        {/* ABOUT TEXT */}
        <div
          className="home-about__content"
          data-reveal
        >
          <p className="home-about__eyebrow">{t("eyebrow")}</p>

          <p className="home-about__intro">{t("intro")}</p>

          <h2>
            {t("titleFirst")}
            <br />
            {t("titleSecond")}
            <br />
            {t("titleThird")}
          </h2>

          <span className="home-about__and">{t("and")}</span>

          <Link href="/about" className="home-about__link">
            {t("button")}
            <span aria-hidden="true">â†—</span>
          </Link>
        </div>

        {/* BOTTOM LEFT IMAGE */}
        <div
          className="home-about__image-bottom"
          data-reveal="fade"
          data-reveal-delay="1"
        >
          <Image
            src="/aurelle-studio/images/home/about/aurelle-about-n2.webp"
            alt="Aurelle Studio editorial photography"
            width={650}
            height={850}
            sizes="(max-width: 768px) 85vw, 40vw"
          />
        </div>

      </div>
    </section>
  );
}
