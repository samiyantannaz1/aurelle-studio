import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactClosing from "@/components/contact/ContactClosing";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({
  params,
}: ContactPageProps) {
  const { locale } = await params;

  return (
    <main>
      <ContactHero locale={locale} />
      <ContactForm locale={locale} />
      <ContactClosing locale={locale} />
    </main>
  );
}