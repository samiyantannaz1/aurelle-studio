import Image from "next/image";

type ContactClosingProps = {
  locale: string;
};

export default function ContactClosing({ locale }: ContactClosingProps) {
  const isFa = locale === "fa";

  return (
    <section className="contact-closing">
      <div className="contact-closing__heading">
        <p>{isFa ? "با مهر، استودیو اورل" : "WITH LOVE, AURELLE STUDIO"}</p>

        <h2>
          {isFa
            ? "مشتاق شنیدن داستان شما هستیم."
            : "We can't wait to hear your story."}
        </h2>
      </div>

      <div className="contact-closing__images">
        <div className="contact-closing__image contact-closing__image--one">
          <Image
            src="/aurelle-studio/images/contact/contact-detail-01.webp"
            alt="Aurelle Studio wedding detail"
            fill
            sizes="(max-width: 768px) 90vw, 45vw"
          />
        </div>

        <div className="contact-closing__image contact-closing__image--two">
          <Image
            src="/aurelle-studio/images/contact/contact-detail-02.webp"
            alt="Aurelle Studio editorial detail"
            fill
            sizes="(max-width: 768px) 90vw, 45vw"
          />
        </div>
      </div>
    </section>
  );
}