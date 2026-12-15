import { useTranslations } from "next-intl";

export default function PortfolioIntro() {
  const t = useTranslations("portfolio.intro");

  return (
    <section className="flex h-[80px] items-center justify-center bg-[#24201e] px-6 text-center text-white pt-15">
      <h2 className="font-serif text-3xl font-light tracking-[0.12em] md:text-5xl">
        {t("title")}
      </h2>
    </section>
  );
}