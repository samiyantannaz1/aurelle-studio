

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AboutQuote() {
  const t = useTranslations("about.quote");

  return (
    <section className="about-quote">
      <div className="about-quote__inner">
        <p className="about-quote__eyebrow">
          {t("eyebrow")}
        </p>

        <blockquote>
          {t("line1")}
          <br />
          {t("line2")}
          <br />
          <em>{t("line3")}</em>
        </blockquote>

        <div className="about-quote__signature">
          <Image
            src="/aurelle-studio/images/about/about-signature.svg"
            alt={t("signatureAlt")}
            width={220}
            height={90}
          />
        </div>

        <p className="about-quote__name">
          {t("name")}
        </p>
      </div>
    </section>
  );
}
