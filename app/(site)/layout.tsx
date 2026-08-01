import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "../globals.css";

import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/MotionProvider";
import { buildWhatsAppLink, resolveWhatsAppNumber } from "@/lib/whatsapp";
import { client } from "@/sanity/lib/client";
import { siteSettingsQuery, type SiteSettings } from "@/sanity/lib/queries";
import { SITE_SETTINGS_TAG } from "@/sanity/lib/tags";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
});

const SITE_DESCRIPTION =
  "Изысканная посуда из Европы и лучшие коллекции для особенных моментов.";

export const metadata: Metadata = {
  title: {
    default: "АйБутик — премиальная посуда",
    template: "%s | АйБутик",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: "АйБутик",
    title: "АйБутик — премиальная посуда",
    description: SITE_DESCRIPTION,
    locale: "ru_RU",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await client.fetch<SiteSettings | null>(
    siteSettingsQuery,
    {},
    { next: { revalidate: 60, tags: [SITE_SETTINGS_TAG] } }
  );
  const whatsappHref = buildWhatsAppLink(
    resolveWhatsAppNumber(settings),
    "Здравствуйте! Хочу узнать больше о товарах AyButik."
  );

  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>
          <Header
            whatsappHref={whatsappHref}
            logo={settings?.logo ?? null}
            shopName={settings?.shopName ?? null}
          />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
