import Image from "next/image";
import Link from "next/link";

import { VaseIcon } from "@/components/icons";
import { urlForImage } from "@/sanity/lib/image";
import {
  PRODUCT_AVAILABILITY_LABELS,
  PRODUCT_LABELS,
  type ProductListItem,
} from "@/sanity/lib/queries";

export function ProductCard({ product }: { product: ProductListItem }) {
  const { title, slug, price, salePrice, label, availability, image } = product;
  const hasPrice = typeof price === "number";
  const hasDiscount =
    hasPrice && typeof salePrice === "number" && salePrice < price;
  const badgeText = hasDiscount
    ? "Скидка"
    : label && label !== "none"
      ? PRODUCT_LABELS[label]
      : null;

  return (
    <Link
      href={`/product/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-[0_20px_40px_-24px_rgba(0,0,0,0.8)] transition-transform duration-300 active:scale-[0.98] md:hover:shadow-[0_28px_60px_-20px_rgba(201,162,39,0.25)]"
    >
      <div className="relative aspect-square overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-10 rounded-t-2xl ring-1 ring-inset ring-white/5 transition-all duration-300 group-active:ring-gold/60 md:group-hover:ring-gold/60" />
        {image ? (
          <Image
            src={urlForImage(image).width(600).height(600).fit("crop").url()}
            alt={title}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 ease-out group-active:scale-[1.02] md:group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-ink">
            <VaseIcon className="h-10 w-10 text-cream/15" />
          </div>
        )}
        {badgeText ? (
          <span className="absolute left-3 top-3 z-20 rounded-full bg-gold px-2.5 py-1 text-[11px] font-medium tracking-wide text-black sm:left-4 sm:top-4 sm:px-3 sm:text-xs">
            {badgeText}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 py-4 sm:gap-2 sm:px-5 sm:py-5">
        <h3 className="line-clamp-2 min-h-[2.5rem] break-words text-sm font-medium leading-tight text-cream">
          {title}
        </h3>
        <div className="flex items-center gap-2 sm:gap-3">
          {hasPrice ? (
            hasDiscount ? (
              <>
                <span className="text-base font-semibold text-white sm:text-lg">
                  {salePrice} ₽
                </span>
                <span className="text-xs text-cream/40 line-through sm:text-sm">
                  {price} ₽
                </span>
              </>
            ) : (
              <span className="text-base font-semibold text-white sm:text-lg">
                {price} ₽
              </span>
            )
          ) : (
            <span className="text-sm text-cream/50">Цена по запросу</span>
          )}
        </div>
        <span className="text-xs text-cream/50">
          {PRODUCT_AVAILABILITY_LABELS[availability]}
        </span>
      </div>
    </Link>
  );
}
