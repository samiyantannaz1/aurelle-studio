import { Link } from "@/i18n/navigation";

type PortfolioCTAProps = {
  locale: "en" | "fa";
};

export default function PortfolioCTA({ locale }: PortfolioCTAProps) {
  const isPersian = locale === "fa";

  return (
    <section className="flex min-h-[520px] flex-col items-center justify-center bg-[#181412] px-6 py-28 text-center text-white md:min-h-[620px] md:py-36">
      <p className={`mb-8 text-[10px] text-[#b69b7d] md:text-xs ${isPersian ? "tracking-normal" : "tracking-[0.35em]"}`}>
        {isPersian ? "داستان شما، به زیباترین شکل روایت می‌شود" : "YOUR STORY, BEAUTIFULLY TOLD"}
      </p>

      <h2 className="max-w-[950px] font-serif text-4xl font-light leading-[1.5] tracking-[0.04em] md:text-6xl lg:text-7xl">
        {isPersian ? (
          <>
            تصاویری منحصربه‌فرد،
            <br />
            <span className="italic text-[#c5ad96]">
              ثبت‌شده با روح و احساس.
            </span>
          </>
        ) : (
          <>
            ONE-OF-A-KIND IMAGES,
            <br />
            <span className="italic text-[#c5ad96]">
              CAPTURED WITH SOUL.
            </span>
          </>
        )}
      </h2>

      <p className={`mt-9 max-w-[540px] text-xs font-light leading-8 text-white/60 md:text-sm ${isPersian ? "tracking-normal" : "tracking-[0.08em]"}`}>
        {isPersian
          ? "مشتاقیم بیشتر درباره برنامه‌ها و ماجراجویی پیش روی شما بدانیم. بیایید با هم داستانی ماندگار خلق کنیم."
          : "We’d love to hear more about your upcoming adventure. Let’s create something beautiful together."}
      </p>

      <Link
        href="/contact"
        className={`mt-12 inline-flex min-w-[190px] items-center justify-center border border-[#b69b7d] px-9 py-4 text-[10px] text-[#e0c6a8] transition-all duration-500 hover:bg-[#b69b7d] hover:text-[#181412] ${isPersian ? "tracking-normal" : "tracking-[0.25em]"}`}
      >
        {isPersian ? "با ما در ارتباط باشید" : "GET IN TOUCH"}
      </Link>
    </section>
  );
}
