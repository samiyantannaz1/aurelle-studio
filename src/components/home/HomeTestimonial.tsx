
import { useTranslations } from "next-intl";

export default function HomeTestimonial() {
  const t = useTranslations("home.testimonial");

  return (
    <section className="home-testimonial">
      {/* TESTIMONIAL CONTENT */}
      <div className="home-testimonial__content">
        <p className="home-testimonial__eyebrow">
          {t("eyebrow")}
        </p>

        <blockquote>
          “{t("quoteStart")}{" "}
          <em>{t("quoteEmphasis")}</em>
          {t("quoteEnd")}”
        </blockquote>

        <p className="home-testimonial__signature">
          {t("name")}
        </p>

        <p className="home-testimonial__role">
          {t("role")}
        </p>
      </div>
    </section>
  );
}
