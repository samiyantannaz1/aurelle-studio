
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AboutStudio() {
  const t = useTranslations("about.studio");
  const headingLines = t("heading").split("\n");

  return (
    <section className="about-studio">
      <div className="about-studio__inner">

        <div className="about-studio__image about-studio__image--left">
          <Image
            src="/aurelle-studio/images/about/2019_07_30_brandshoot-studio_0022.webp"
            alt="Aurelle Studio"
            fill
            sizes="(max-width: 768px) 90vw, 30vw"
          />
        </div>

        <div className="about-studio__content">
          <p className="about-studio__eyebrow">
            {t("eyebrow")}
          </p>

          <h2>
            {headingLines[0]}
            <br />
            <em>{headingLines[1]}</em>
          </h2>

          <p>{t("paragraph1")}</p>

          <p>{t("paragraph2")}</p>

          <p>{t("paragraph3")}</p>
        </div>

        <div className="about-studio__image about-studio__image--right">
          <Image
            src="/aurelle-studio/images/about/about-detail-01.webp"
            alt="A detail from Aurelle Studio"
            fill
            sizes="(max-width: 768px) 90vw, 30vw"
          />
        </div>

      </div>
    </section>
  );
}
