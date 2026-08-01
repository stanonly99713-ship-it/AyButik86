import type { Metadata } from "next";
import Image from "next/image";

import { TrustSection } from "@/components/TrustSection";
import { GOLD_BUTTON_CLASS } from "@/lib/styles";
import { buildWhatsAppLink, resolveWhatsAppNumber } from "@/lib/whatsapp";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  homePageQuery,
  siteSettingsQuery,
  type HomePage,
  type SiteSettings,
} from "@/sanity/lib/queries";
import { HOME_PAGE_TAG, SITE_SETTINGS_TAG } from "@/sanity/lib/tags";

export const metadata: Metadata = {
  title: "О магазине",
  description:
    "АйБутик — премиальная посуда из Европы для дома и особенных моментов.",
};

export default async function AboutPage() {
  const [homePage, settings] = await Promise.all([
    client.fetch<HomePage | null>(
      homePageQuery,
      {},
      { next: { revalidate: 60, tags: [HOME_PAGE_TAG] } }
    ),
    client.fetch<SiteSettings | null>(
      siteSettingsQuery,
      {},
      { next: { revalidate: 60, tags: [SITE_SETTINGS_TAG] } }
    ),
  ]);

  const whatsappHref =
    buildWhatsAppLink(
      resolveWhatsAppNumber(settings),
      "Здравствуйте! Хочу узнать больше об АйБутик."
    ) ?? "/contacts";

  const title = homePage?.brandStatementTitle ?? "О магазине АйБутик";
  const text =
    homePage?.brandStatementText ??
    "Мы отбираем посуду, которая превращает обычный ужин в событие: изысканный фарфор, стекло и керамику от европейских мастерских. Каждая коллекция — это баланс формы, материала и характера, достойный вашего стола.";

  return (
    <>
      <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-24 sm:px-10 md:pt-32">
        <span className="text-xs tracking-[0.35em] text-cream/50 sm:text-sm sm:tracking-[0.4em]">
          О МАГАЗИНЕ
        </span>
        <h1 className="mt-3 break-words font-display text-3xl text-cream sm:text-5xl">
          {title}
        </h1>

        {homePage?.brandStatementImage ? (
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-card">
            <Image
              src={urlForImage(homePage.brandStatementImage)
                .width(1600)
                .height(1000)
                .fit("crop")
                .url()}
              alt={title}
              fill
              sizes="(min-width: 768px) 800px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </div>
        ) : null}

        <p className="mt-10 max-w-2xl break-words text-base leading-relaxed text-cream/70 sm:text-lg">
          {text}
        </p>

        <div className="mt-10">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={GOLD_BUTTON_CLASS}
          >
            Написать в WhatsApp
          </a>
        </div>
      </div>

      <TrustSection whatsappHref={whatsappHref} />
    </>
  );
}
