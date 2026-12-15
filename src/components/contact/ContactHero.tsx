
import Image from "next/image";

type ContactHeroProps = {
  locale: string;
};

export default function ContactHero({ locale }: ContactHeroProps) {
  const isFa = locale === "fa";

  return (
    <section className={`contact-hero ${isFa ? "contact-hero--fa" : ""}`}>
      <div className="contact-hero__image">
        <Image
          src="/aurelle-studio/images/contact/contact-hero.webp"
          alt="Aurelle Studio wedding photography"
          fill
          priority
          sizes="100vw"
        />
        <div className="contact-hero__overlay" />
      </div>

      <div className="contact-hero__content">
        <p className="contact-hero__eyebrow">
          {isFa ? "شروع یک داستان تازه" : "LET'S BEGIN SOMETHING BEAUTIFUL"}
        </p>

        <h1>{isFa ? "ارتباط با ما" : "INQUIRE"}</h1>

        <p className="contact-hero__description">
          {isFa
            ? "دوست داریم درباره داستان و روز خاص شما بیشتر بدانیم."
            : "We would love to hear about your story and the celebration you are dreaming of."}
        </p>
      </div>
    </section>
  );
}
