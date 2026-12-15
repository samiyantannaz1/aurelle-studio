
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const galleryImages = [
  "aurelle-gallery-1.webp",
  "aurellee-gallery-2.webp",
  "aurelle-gallery-3.webp",
  "aurelle-gallery-4.webp",
  "aurelle-gallery-5.webp",
  "aurelle-gallery-6.webp",
  "aurelle-gallery-8.webp",
  "aurelle-gallery-9.webp",
  "aurelle-gallery-10.webp",
  "aurellee-gallery-11.webp",
];

export default function HomeGallery() {
  const t = useTranslations("home.gallery");
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrent((previous) => (previous + 1) % galleryImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="studio-intro">
      <div className="studio-intro__heading">
        <p className="studio-intro__eyebrow">{t("eyebrow")}</p>

        <h2>
          {t("titleFirst")}
          <span className="studio-intro__in">{t("connector")}</span>
          {t("titleSecond")}
          <br />
          {t("titleThird")}
        </h2>

        <div className="studio-intro__signature">
          <Image
            src="/aurelle-studio/images/home/signature/aurelle-signature-gold.webp"
            alt="Aurelle Studio signature"
            width={420}
            height={150}
            className="signature-image"
          />
        </div>
      </div>

      <div className="studio-intro__gallery">
        {galleryImages.map((image, index) => (
          <div
            key={image}
            className={`studio-intro__slide ${
              current === index ? "is-active" : ""
            }`}
          >
            <Image
              src={`/aurelle-studio/images/home/gallery/${image}`}
              alt={`Aurelle Studio destination photography ${index + 1}`}
              fill
              sizes="(max-width: 768px) 90vw, 684px"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      <div className="studio-intro__footer">
        <p className="studio-intro__description">{t("description")}</p>

        <Link href="/about" className="studio-intro__button">
          {t("button")}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
