import type { Metadata } from "next";
import type { ComponentType } from "react";

import {
  ClockIcon,
  InstagramIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { GOLD_BUTTON_CLASS } from "@/lib/styles";
import { buildWhatsAppLink, resolveWhatsAppNumber } from "@/lib/whatsapp";
import { client } from "@/sanity/lib/client";
import { siteSettingsQuery, type SiteSettings } from "@/sanity/lib/queries";
import { SITE_SETTINGS_TAG } from "@/sanity/lib/tags";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Адрес, телефон и график работы АйБутик — премиального магазина посуды.",
};

interface ContactRow {
  key: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export default async function ContactsPage() {
  const settings = await client.fetch<SiteSettings | null>(
    siteSettingsQuery,
    {},
    { next: { revalidate: 60, tags: [SITE_SETTINGS_TAG] } }
  );
  const whatsappNumber = resolveWhatsAppNumber(settings);
  const whatsappHref = buildWhatsAppLink(
    whatsappNumber,
    "Здравствуйте! Есть вопрос по AyButik."
  );

  const allRows: (ContactRow | null)[] = [
    settings?.phone
      ? {
          key: "phone",
          icon: PhoneIcon,
          label: "ТЕЛЕФОН",
          value: settings.phone,
          href: `tel:${settings.phone.replace(/[^\d+]/g, "")}`,
        }
      : null,
    whatsappNumber
      ? {
          key: "whatsapp",
          icon: WhatsAppIcon,
          label: "WHATSAPP",
          value: whatsappNumber,
          href: whatsappHref ?? undefined,
          external: true,
        }
      : null,
    settings?.address
      ? {
          key: "address",
          icon: PinIcon,
          label: "АДРЕС МАГАЗИНА",
          value: settings.address,
          href: settings.mapLink ?? undefined,
          external: true,
        }
      : null,
    settings?.workingHours
      ? {
          key: "hours",
          icon: ClockIcon,
          label: "ГРАФИК РАБОТЫ",
          value: settings.workingHours,
        }
      : null,
    settings?.instagram
      ? {
          key: "instagram",
          icon: InstagramIcon,
          label: "INSTAGRAM",
          value: "Открыть профиль",
          href: settings.instagram,
          external: true,
        }
      : null,
  ];
  const rows = allRows.filter((row): row is ContactRow => row !== null);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-24 sm:px-10 md:pb-24 md:pt-32">
      <span className="text-xs tracking-[0.35em] text-cream/50 sm:text-sm sm:tracking-[0.4em]">
        КОНТАКТЫ
      </span>
      <h1 className="mt-3 break-words font-display text-3xl text-cream sm:text-4xl md:text-5xl">
        {settings?.shopName ?? "AyButik"}
      </h1>

      <div className="mt-12 flex flex-col divide-y divide-white/10 border-t border-white/10 sm:mt-16">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex items-start gap-4 py-6 sm:gap-6 sm:py-8"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
              <row.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-xs tracking-[0.3em] text-cream/40">
                {row.label}
              </h2>
              {row.href ? (
                <a
                  href={row.href}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noopener noreferrer" : undefined}
                  className="mt-2 block break-words text-base text-cream/80 transition-colors hover:text-gold sm:text-lg"
                >
                  {row.value}
                </a>
              ) : (
                <p className="mt-2 break-words text-base text-cream/80 sm:text-lg">
                  {row.value}
                </p>
              )}
            </div>
          </div>
        ))}

        {rows.length === 0 ? (
          <p className="py-8 text-sm text-cream/50">
            Контактные данные скоро появятся здесь.
          </p>
        ) : null}
      </div>

      {whatsappHref ? (
        <div className="mt-12 sm:mt-16">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full sm:w-fit ${GOLD_BUTTON_CLASS}`}
          >
            Написать в WhatsApp
          </a>
        </div>
      ) : null}
    </div>
  );
}
