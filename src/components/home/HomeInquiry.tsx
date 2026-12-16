

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LazyVideo from "@/components/motion/LazyVideo";

export default function HomeInquiry() {
  const t = useTranslations("home.inquiry");

  return (
    <section className="home-inquiry">
      <LazyVideo
        className="home-inquiry__video"
        src="/aurelle-studio/videos/inquiry-video.mp4"
      />

      <div className="home-inquiry__overlay" />

      <div className="home-inquiry__content">
        <span className="home-inquiry__eyebrow">
          {t("eyebrow")}
        </span>

        <h2 className="home-inquiry__title">
          {t("titleFirst")}
          <br />
          {t("titleSecond")}{" "}
          <em>{t("titleEmphasis")}</em>
        </h2>

        <p className="home-inquiry__description">
          {t("description")}
        </p>

        <Link
          href="/contact"
          className="home-inquiry__button"
        >
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
