import type { Metadata } from "next";

import { ProductGrid } from "@/components/ProductGrid";
import { client } from "@/sanity/lib/client";
import { productsQuery, type ProductListItem } from "@/sanity/lib/queries";
import { PRODUCTS_TAG } from "@/sanity/lib/tags";

export const metadata: Metadata = {
  title: "Премиальная посуда в Москве",
  description:
    "Каталог премиальной посуды АйБутик — изысканные коллекции из Европы для дома и особенных моментов.",
};

export default async function CatalogPage() {
  const products = await client.fetch<ProductListItem[]>(
    productsQuery,
    {},
    { next: { revalidate: 60, tags: [PRODUCTS_TAG] } }
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-10 md:pt-32">
      <div className="mb-8 flex flex-col gap-2 sm:mb-12 sm:gap-3">
        <span className="text-xs tracking-[0.35em] text-cream/50 sm:text-sm sm:tracking-[0.4em]">
          КАТАЛОГ
        </span>
        <h1 className="break-words font-display text-3xl text-cream sm:text-4xl md:text-5xl">
          Вся коллекция посуды
        </h1>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
