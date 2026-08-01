"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useEffect, useState } from "react";

import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { GOLD_BUTTON_CLASS } from "@/lib/styles";
import type { SiteSettings } from "@/sanity/lib/queries";

const NAV_LINKS = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/about", label: "О магазине" },
  { href: "/contacts", label: "Контакты" },
];

export function Header({
  whatsappHref,
  logo,
  shopName,
}: {
  whatsappHref: string | null;
  logo: SiteSettings["logo"];
  shopName: string | null;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollY } = useScroll();
  const hasWhatsApp = Boolean(whatsappHref);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setHasScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-300 md:h-20 ${
          hasScrolled
            ? "border-gold/15 bg-ink/90 backdrop-blur-sm md:backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <Logo logo={logo} shopName={shopName} />

          <nav className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative text-sm tracking-wide text-cream/80 transition-colors hover:text-cream"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            {hasWhatsApp ? (
              <a
                href={whatsappHref ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors active:bg-gold/20 md:hidden"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            ) : (
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/10 text-gold/30 md:hidden"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </span>
            )}

            {hasWhatsApp ? (
              <a
                href={whatsappHref ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden md:inline-flex ${GOLD_BUTTON_CLASS}`}
              >
                Заказать
              </a>
            ) : (
              <span
                aria-disabled="true"
                className={`hidden cursor-not-allowed opacity-40 md:inline-flex ${GOLD_BUTTON_CLASS}`}
              >
                Заказать
              </span>
            )}

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Открыть меню"
              className="flex h-11 w-11 items-center justify-center text-cream md:hidden"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 md:hidden"
            />
            <motion.div
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[70] flex w-4/5 max-w-xs flex-col bg-ink px-6 pb-8 pt-24 shadow-2xl md:hidden"
            >
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Закрыть меню"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-cream"
              >
                <CloseIcon className="h-6 w-6" />
              </button>

              <nav className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="border-b border-white/5 py-4 text-base text-cream/90 active:text-gold"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {hasWhatsApp ? (
                <a
                  href={whatsappHref ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className={`mt-6 w-full ${GOLD_BUTTON_CLASS}`}
                >
                  Заказать через WhatsApp
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className={`mt-6 w-full cursor-not-allowed opacity-40 ${GOLD_BUTTON_CLASS}`}
                >
                  Заказать через WhatsApp
                </span>
              )}
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
