
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const instagramImages = [
  "/aurelle-studio/images/home/instagram/aurelle-instagram-1.webp",
  "/aurelle-studio/images/home/instagram/aurelle-instagram-2.webp",
  "/aurelle-studio/images/home/instagram/aurelle-instagram-3.webp",
  "/aurelle-studio/images/home/instagram/aurelle-instagram-4.webp",
  "/aurelle-studio/images/home/instagram/aurelle-instagram-5.webp",
];

export default function HomeInstagram() {
  const t = useTranslations("home.instagram");

  return (
    <section className="home-instagram">
      <div className="home-instagram__top">
        <div className="home-instagram__newsletter">
          <span className="home-instagram__eyebrow">
            {t("eyebrow")}
          </span>

          <h2 className="home-instagram__title">
            {t("titleFirst")}
            <br />
            <em>{t("titleSecond")}</em>
          </h2>

          <p className="home-instagram__description">
            {t("description")}
          </p>

          <Link
            href="/contact"
            className="home-instagram__button"
          >
            {t("button")}
          </Link>
        </div>

        <div className="home-instagram__social">
          <span className="home-instagram__eyebrow">
            {t("socialEyebrow")}
          </span>

          <h3>{t("socialTitle")}</h3>

          <div className="home-instagram__social-links">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              {t("instagram")}
            </a>

            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
              {t("pinterest")}
            </a>
          </div>
        </div>
      </div>

      <div className="home-instagram__gallery">
        {instagramImages.map((src, index) => (
          <div
            className="home-instagram__image"
            key={src}
          >
            <Image
              src={src}
              alt={`Aurelle Studio wedding photography ${index + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
            />
          </div>
        ))}
      </div>

      <div className="home-instagram__follow">
        <span>{t("followTitle")}</span>
        <p>{t("followSubtitle")}</p>
      </div>
    </section>
  );
}
