
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AboutHero() {
  const t = useTranslations("about.hero");

  return (
    <section className="about-hero">
      <div className="about-hero__video">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="/aurelle-studio/images/about/hero-background.mp4"
            type="video/mp4"
          />
        </video>

        <div className="about-hero__overlay" />

        <h1>{t("title")}</h1>
      </div>

      <div className="about-hero__portrait">
        <Image
          src="/aurelle-studio/images/about/hero-portrait.webp"
          alt="Aurelle Studio portrait"
          fill
          priority
          sizes="(max-width: 768px) 75vw, 320px"
        />
      </div>
    </section>
  );
}
