
"use client";

import { useTranslations } from "next-intl";

export default function VideoStatement() {
  const t = useTranslations("home.videoStatement");

  return (
    <section className="video-statement">
      <div className="video-statement__sticky">
        <video
          className="video-statement__background"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/aurelle-studio/videos/studio-background.mp4" type="video/mp4" />
        </video>

        <div className="video-statement__overlay" />

        <div className="video-statement__content">
          <h2>
            {t("titleFirst")}
            <br />
            {t("titleSecond")}
          </h2>

          <span className="video-statement__and">
            {t("connector")}
          </span>

          <p>{t("description")}</p>
        </div>
      </div>
    </section>
  );
}
