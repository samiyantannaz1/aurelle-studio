


"use client";

import { useTranslations } from "next-intl";
import LazyVideo from "@/components/motion/LazyVideo";

export default function VideoStatement() {
  const t = useTranslations("home.videoStatement");

  return (
    <section className="video-statement">
      <div className="video-statement__sticky">
        <LazyVideo
          className="video-statement__background"
          src="/aurelle-studio/videos/studio-background.mp4"
        />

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
