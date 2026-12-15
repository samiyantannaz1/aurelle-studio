
"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { AnimatePresence, motion } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const locale = useLocale();
  const t = useTranslations("header");
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = () => {
    const nextLocale = locale === "en" ? "fa" : "en";
    const currentUrl = `${pathname}${window.location.search}`;

    router.replace(currentUrl, {
      locale: nextLocale,
    });

    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const menuItems = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/portfolio", label: t("portfolio") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 text-[#24201e] shadow-sm backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex min-h-24 max-w-[1600px] items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="text-xl font-light tracking-[0.22em]"
          aria-label="Aurelle Studio Home"
        >
          AURELLE STUDIO
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-10 md:flex">
          <Link href="/" className="text-xs tracking-[0.16em]">
            {t("home")}
          </Link>

          <Link href="/about" className="text-xs tracking-[0.16em]">
            {t("about")}
          </Link>

          <Link href="/portfolio" className="text-xs tracking-[0.16em]">
            {t("portfolio")}
          </Link>

          <Link href="/contact" className="text-xs tracking-[0.16em]">
            {t("contact")}
          </Link>

          <button
            type="button"
            onClick={switchLocale}
            className="text-xs tracking-[0.16em] transition-opacity hover:opacity-50"
            aria-label={
              locale === "en"
                ? t("switchToPersian")
                : t("switchToEnglish")
            }
          >
            {locale === "en" ? "FA" : "EN"}
          </button>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="flex h-11 w-11 flex-col items-end justify-center gap-[6px] md:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label={t("openMenu")}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="h-px w-7 bg-current" />
          <span className="h-px w-5 bg-current" />
          <span className="h-px w-7 bg-current" />
        </button>
      </div>

      {/* MOBILE FULL-SCREEN MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-[60] flex h-[100dvh] min-h-[100dvh] flex-col overflow-y-auto bg-[#68766C] px-8 pb-8 pt-[env(safe-area-inset-top)] text-white md:hidden"
            aria-label="Mobile navigation"
          >
            {/* MENU TOP BAR */}
            <div className="flex min-h-24 shrink-0 items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-light tracking-[0.22em]"
              >
                AURELLE STUDIO
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center text-3xl font-light transition-transform duration-300 hover:rotate-90"
                aria-label={t("closeMenu")}
              >
                ×
              </button>
            </div>

            {/* MENU LINKS */}
            <div className="flex flex-1 flex-col items-center justify-center gap-8 py-10">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.12 + index * 0.1,
                    duration: 0.5,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={
                      locale === "en"
                        ? "mobile-menu-link mobile-menu-link--english"
                        : "mobile-menu-link mobile-menu-link--persian"
                    }
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* MENU BOTTOM */}
            <div className="flex shrink-0 items-center justify-center pb-6">
              <button
                type="button"
                onClick={switchLocale}
                className="border-b border-white/50 pb-1 text-xs tracking-[0.2em] transition-opacity duration-300 hover:opacity-60"
              >
                {locale === "en" ? t("persian") : t("english")}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
