
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import HomeGallery from "@/components/home/HomeGallery";
import VideoStatement from "@/components/home/VideoStatement";
import HomeAbout from "@/components/home/HomeAbout";
import AboutStatement from "@/components/home/AboutStatement";
import VideoDivider from "@/components/home/VideoDivider";
import HomePortfolio from "@/components/home/HomePortfolio";
import HomeTestimonial from "@/components/home/HomeTestimonial";
import HomeFeaturedWeddings from "@/components/home/HomeFeaturedWeddings";
import HomeApproach from "@/components/home/HomeApproach";
import HomeInquiry from "@/components/home/HomeInquiry";
import HomeInstagram from "@/components/home/HomeInstagram";
const heroImages = Array.from(
  { length: 9 },
  (_, index) =>
    `/aurelle-studio/images/home/hero/aurelle-hero-${index + 1}.${index === 8 ? "jpg" : "png"}`
);

export default function Home() {
  const t = useTranslations("home.hero");
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrent((previous) => (previous + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main>
      <section className="home-hero">
        <div className="home-hero__images">
          {heroImages.map((image, index) => (
            <div
              key={image}
              className={`home-hero__slide ${
                current === index ? "is-active" : ""
              }`}
            >
              <div className="home-hero__top">
                <img
                  src={image}
                  alt=""
                  className={`hero-image hero-image-${index + 1}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="home-hero__overlay" />

        <div className="home-hero__content">
          <p className="home-hero__eyebrow">{t("eyebrow")}</p>

          <h1>
            {t("titleFirst")}
            <br />
            <em>{t("titleSecond")}</em>
          </h1>

          <Link href="/portfolio" className="home-hero__link">
            {t("button")}
            <span>↗</span>
          </Link>
        </div>

        <div className="home-hero__counter">
          {String(current + 1).padStart(2, "0")}
          <span> / 09</span>
        </div>
      </section>
      <HomeGallery />
      <VideoStatement />
      <HomeAbout />
      <AboutStatement />
      <VideoDivider />
      <HomePortfolio />
      <HomeTestimonial />
      <HomeFeaturedWeddings />
      <HomeApproach />
      <HomeInquiry />
      <HomeInstagram />
    </main>
  );
}
