import { CategoryCard } from "@/components/CategoryCard";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { TrustSection } from "@/components/TrustSection";
import { buildWhatsAppLink, resolveWhatsAppNumber } from "@/lib/whatsapp";
import { client } from "@/sanity/lib/client";
import {
  homePageQuery,
  siteSettingsQuery,
  type HomePage,
  type SiteSettings,
} from "@/sanity/lib/queries";
import {
  CATEGORIES_TAG,
  HOME_PAGE_TAG,
  PRODUCTS_TAG,
  SITE_SETTINGS_TAG,
} from "@/sanity/lib/tags";

export default async function Home() {
  const [homePage, settings] = await Promise.all([
    client.fetch<HomePage | null>(
      homePageQuery,
      {},
      {
        next: {
          revalidate: 60,
          tags: [HOME_PAGE_TAG, PRODUCTS_TAG, CATEGORIES_TAG],
        },
      }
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
      "Здравствуйте! Хочу узнать больше о товарах AyButik."
    ) ?? "/contacts";

  return (
    <div className="flex flex-1 flex-col">
      <Hero homePage={homePage} />

      {homePage?.categoryBlocks && homePage.categoryBlocks.length > 0 ? (
        <section
          id="categories"
          className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-10 sm:py-24"
        >
          <h2 className="mb-6 font-display text-2xl text-cream sm:mb-10 sm:text-3xl">
            Категории
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
            {homePage.categoryBlocks.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        </section>
      ) : null}

      {homePage?.featuredProducts && homePage.featuredProducts.length > 0 ? (
        <section className="mx-auto w-full max-w-6xl border-t border-white/5 px-4 py-16 sm:px-10 sm:py-24">
          <h2 className="mb-6 font-display text-2xl text-cream sm:mb-10 sm:text-3xl">
            Рекомендуем
          </h2>
          <ProductGrid products={homePage.featuredProducts} />
        </section>
      ) : null}

      <TrustSection whatsappHref={whatsappHref} />
    </div>
  );
}
