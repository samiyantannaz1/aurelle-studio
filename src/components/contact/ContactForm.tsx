"use client";

import { useState } from "react";

type ContactFormProps = {
  locale: string;
};

export default function ContactForm({ locale }: ContactFormProps) {
  const isFa = locale === "fa";
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-form-section">
      <div className="contact-form-section__intro">
        <p className="contact-form-section__eyebrow">
          {isFa ? "شروع گفت‌وگو" : "LET'S CONNECT"}
        </p>

        <h2>
          {isFa
            ? "از داستان زیبای خود برایمان بگویید."
            : "We would love to hear your story."}
        </h2>

        <p>
          {isFa
            ? "هر جشن، داستانی منحصربه‌فرد دارد. کمی درباره روز خاص خود برایمان بنویسید."
            : "Every celebration has a story. Tell us a little about the day you are dreaming of."}
        </p>

        <div className="contact-form-section__details">
          <span>{isFa ? "ایمیل" : "EMAIL"}</span>
          <a href="mailto:hello@aurellestudio.com">
            hello@aurellestudio.com
          </a>
        </div>
      </div>

      <div className="contact-form-section__form-wrap">
        {submitted ? (
          <p className="contact-form-success">
            {isFa
              ? "از پیام شما سپاسگزاریم."
              : "Thank you for reaching out."}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form__field">
              <label htmlFor="fullName">
                {isFa ? "نام کامل" : "YOUR NAME"}
              </label>
              <input id="fullName" name="fullName" required />
            </div>

            <div className="contact-form__field">
              <label htmlFor="email">
                {isFa ? "ایمیل" : "EMAIL ADDRESS"}
              </label>
              <input id="email" name="email" type="email" required />
            </div>

            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="weddingDate">
                  {isFa ? "تاریخ مراسم" : "WEDDING DATE"}
                </label>
                <input id="weddingDate" name="weddingDate" type="date" />
              </div>

              <div className="contact-form__field">
                <label htmlFor="location">
                  {isFa ? "محل برگزاری" : "LOCATION"}
                </label>
                <input id="location" name="location" />
              </div>
            </div>

            <div className="contact-form__field">
              <label htmlFor="service">
                {isFa ? "خدمات موردنظر" : "SERVICE"}
              </label>
              <select id="service" name="service" defaultValue="" required>
                <option value="" disabled>
                  {isFa ? "انتخاب کنید" : "Please select"}
                </option>
                <option value="wedding-photography">
                  {isFa ? "عکاسی عروسی" : "Wedding Photography"}
                </option>
                <option value="destination-wedding">
                  {isFa ? "عروسی مقصد" : "Destination Wedding"}
                </option>
                <option value="other">
                  {isFa ? "سایر موارد" : "Something Else"}
                </option>
              </select>
            </div>

            <div className="contact-form__field">
              <label htmlFor="message">
                {isFa ? "درباره داستانتان بنویسید" : "TELL US ABOUT YOUR PLANS"}
              </label>
              <textarea id="message" name="message" rows={5} required />
            </div>

            <button type="submit" className="contact-form__submit">
              {isFa ? "ارسال پیام" : "SEND YOUR INQUIRY"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}