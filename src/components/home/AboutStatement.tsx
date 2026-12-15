
"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AboutStatement() {
  const t = useTranslations("home.statement");

  return (
    <section className="about-statement">
      <div className="about-statement__inner">

        {/* LEFT IMAGE */}
        <div className="about-statement__image about-statement__image--left">
          <Image
            src="/aurelle-studio/images/home/discover/aurelle-discover-1.webp"
            alt="Aurelle Studio destination photography"
            fill
            sizes="(max-width: 768px) 42vw, 30vw"
          />
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-statement__image about-statement__image--right">
          <Image
            src="/aurelle-studio/images/home/discover/aurelle-discover-2.webp"
            alt="Aurelle Studio editorial photography"
            fill
            sizes="(max-width: 768px) 42vw, 30vw"
          />
        </div>

        {/* CENTER HEADLINE */}
        <div className="about-statement__headline">
          <h2>
            <span>{t("line1")}</span>
            <span>{t("line2")}</span>
            <span>{t("line3")}</span>
            <span>{t("line4")}</span>
            <span>{t("line5")}</span>
          </h2>
        </div>

        {/* DESCRIPTION UNDER LEFT IMAGE */}
        <div className="about-statement__description">
          <p>{t("description")}</p>

          <p>
            <em>{t("emphasis")}</em>
          </p>
        </div>

      </div>
    </section>
  );
}
