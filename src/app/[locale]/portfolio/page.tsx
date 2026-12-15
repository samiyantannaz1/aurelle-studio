import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioIntro from "@/components/portfolio/PortfolioIntro";
import WeddingGrid from "@/components/portfolio/WeddingGrid";
import PortfolioServices from "@/components/portfolio/PortfolioServices";
import PortfolioCTA from "@/components/portfolio/PortfolioCTA";
import HomeInstagram from "@/components/home/HomeInstagram";

type PortfolioPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { locale } = await params;
  const activeLocale = locale === "fa" ? "fa" : "en";

  return (
    <main className="min-h-screen">
      <PortfolioHero />
      <PortfolioIntro />
      <WeddingGrid locale={activeLocale} />
    <PortfolioServices locale={activeLocale} />
<PortfolioCTA locale={activeLocale} />
      <HomeInstagram />
    </main>
  );
}