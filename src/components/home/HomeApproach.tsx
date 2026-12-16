
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function HomeApproach() {
  const t = useTranslations("home.approach");

  return (
    <section className="home-approach">

      {/* Left Portrait Image */}
      <div
        className="home-approach__image"
        data-reveal="fade"
      >
        <Image
          src="/aurelle-studio/images/home/approach/aurelle-approach-portrait.webp"
          alt="Aurelle Studio"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="home-approach__photo"
        />
      </div>

      {/* Right Content Panel */}
      <div
        className="home-approach__content"
        data-reveal
        data-reveal-delay="1"
      >

        <div className="home-approach__text">

          <span className="home-approach__eyebrow">
            {t("eyebrow")}
          </span>

          <h2 className="home-approach__title">
            {t("titleFirst")}
            <br />
            <em>{t("titleSecond")}</em>
          </h2>

          <p className="home-approach__description">
            {t("description")}
          </p>

          <Link
            href="/about"
            className="home-approach__button"
          >
            {t("button")}
          </Link>

        </div>

      </div>

    </section>
  );
}
