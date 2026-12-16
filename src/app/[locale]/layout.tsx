
import type { Metadata } from "next";
import { Suspense } from "react";
import { Italianno } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

import PageMotion from "@/components/motion/PageMotion";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { routing } from "@/i18n/routing";

import "../globals.css";

const italianno = Italianno({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-italianno",
});

export const metadata: Metadata = {
  title: {
    default: "Aurelle Studio | Fine Art Wedding Photography",
    template: "%s | Aurelle Studio",
  },
  description:
    "Aurelle Studio — Fine art wedding and editorial photography.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
      <body className={italianno.variable}>
        <NextIntlClientProvider messages={messages}>
          <PageMotion />

          <Suspense fallback={null}>
            <Header />
          </Suspense>

          {children}

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
