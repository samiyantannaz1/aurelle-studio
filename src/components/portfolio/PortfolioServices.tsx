import Image from "next/image";

type PortfolioServicesProps = {
  locale: "en" | "fa";
};

export default function PortfolioServices({ locale }: PortfolioServicesProps) {
  const services =
    locale === "fa"
      ? [
          "عکاسی عروسی",
          "عروسی در مقاصد خاص",
          "عکاسی نامزدی",
          "عکاسی ادیتوریال",
        ]
      : [
          "WEDDING PHOTOGRAPHY",
          "DESTINATION WEDDINGS",
          "ENGAGEMENT SESSIONS",
          "EDITORIAL PHOTOGRAPHY",
        ];

  return (
    <section className="relative isolate overflow-hidden bg-[#24201e] py-28 md:py-36">
      <Image
        src="/aurelle-studio/images/portfolio-page/services/services-banner.webp"
        alt="Aurelle Studio wedding photography services"
        fill
        sizes="100vw"
        className="z-0 object-cover"
      />

      <div className="absolute inset-0 z-10 bg-black/40" />

      <div className="relative z-20 mx-auto max-w-[1500px] px-6 md:px-10 lg:px-16">
        <div className="mb-16 text-center text-white">
          <p className="mb-5 text-[10px] tracking-[0.35em] text-[#e0c6a8] md:text-xs">
            {locale === "fa" ? "آنچه انجام می‌دهیم" : "WHAT WE DO"}
          </p>

          <h2 className="font-serif text-4xl font-light tracking-[0.08em] md:text-6xl">
            {locale === "fa" ? "خدمات ما" : "OUR SERVICES"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={service}
              className="flex min-h-[190px] items-center justify-center border border-white/20 bg-[#171310]/65 px-5 text-center text-white shadow-xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#c5ad96]/60 hover:bg-[#171310]/80 md:min-h-[230px]"
            >
              <div>
                <span className="mb-5 block font-serif text-sm italic text-[#e0c6a8]">
                  0{index + 1}
                </span>

                <h3 className={`text-[10px] font-light md:text-xs ${locale === "fa" ? "tracking-normal" : "tracking-[0.2em]"}`}>
                  {service}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
