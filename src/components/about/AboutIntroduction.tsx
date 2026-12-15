
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AboutIntroduction() {
  const t = useTranslations("about.introduction");
  const headingLines = t("heading").split("\n");

  return (
    <section className="about-introduction">

      <div className="about-introduction__heading">
        <p className="about-introduction__eyebrow">
          {t("eyebrow")}
        </p>

        <h2>
          {headingLines[0]}
          <br />
          {headingLines[1]}
          <br />
          <em>{headingLines[2]}</em>
        </h2>
      </div>

      <div className="about-introduction__inner">

        <div className="about-introduction__image">
          <Image
            src="/aurelle-studio/images/about/about-portrait.webp"
            alt="Aurelle Studio — editorial wedding photography"
            width={1200}
            height={1600}
            sizes="(max-width: 768px) 90vw, 48vw"
          />
        </div>

        <div className="about-introduction__content">
          <div className="about-introduction__text">
            <p>{t("paragraph1")}</p>

            <p>{t("paragraph2")}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
