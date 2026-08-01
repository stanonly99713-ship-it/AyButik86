import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PortableText } from "next-sanity";

import { GOLD_BUTTON_CLASS } from "@/lib/styles";
import { buildWhatsAppLink, resolveWhatsAppNumber } from "@/lib/whatsapp";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  PRODUCT_AVAILABILITY_LABELS,
  productBySlugQuery,
  siteSettingsQuery,
  type ProductDetail,
  type SiteSettings,
} from "@/sanity/lib/queries";
import { PRODUCTS_TAG, SITE_SETTINGS_TAG, productTag } from "@/sanity/lib/tags";

const getProduct = cache((slug: string) =>
  client.fetch<ProductDetail | null>(
    productBySlugQuery,
    { slug },
    { next: { revalidate: 60, tags: [PRODUCTS_TAG, productTag(slug)] } }
  )
);

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: "Товар не найден" };
  }

  const description =
    product.shortDescription ??
    `${product.title} — премиальная посуда в АйБутик.`;
  const ogImage = product.images[0]
    ? urlForImage(product.images[0]).width(1200).height(630).fit("crop").url()
    : undefined;

  return {
    title: product.title,
    description,
    openGraph: {
      title: `${product.title} | АйБутик`,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProduct(slug),
    client.fetch<SiteSettings | null>(
      siteSettingsQuery,
      {},
      { next: { revalidate: 60, tags: [SITE_SETTINGS_TAG] } }
    ),
  ]);

  if (!product) {
    notFound();
  }

  const {
    title,
    images,
    price,
    salePrice,
    availability,
    brand,
    shortDescription,
    description,
    material,
    color,
    dimensions,
    setQuantity,
    dishwasherSafe,
    microwaveSafe,
    countryOfOrigin,
    category,
  } = product;

  const hasPrice = typeof price === "number";
  const hasDiscount =
    hasPrice && typeof salePrice === "number" && salePrice < price;
  const whatsappHref =
    buildWhatsAppLink(
      resolveWhatsAppNumber(settings),
      `Здравствуйте! Хочу заказать «${title}».`
    ) ?? "/contacts";

  const specs: Array<[string, string]> = [];
  if (brand) specs.push(["Бренд", brand]);
  if (material) specs.push(["Материал", material]);
  if (color) specs.push(["Цвет", color]);
  if (dimensions?.diameterCm) specs.push(["Диаметр", `${dimensions.diameterCm} см`]);
  if (dimensions?.heightCm) specs.push(["Высота", `${dimensions.heightCm} см`]);
  if (dimensions?.volumeMl) specs.push(["Объём", `${dimensions.volumeMl} мл`]);
  if (setQuantity) specs.push(["В наборе", `${setQuantity} предм.`]);
  if (dishwasherSafe) specs.push(["Посудомоечная машина", "Можно"]);
  if (microwaveSafe) specs.push(["Микроволновая печь", "Можно"]);
  if (countryOfOrigin) specs.push(["Страна производства", countryOfOrigin]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-32 pt-24 sm:px-10 md:pb-16 md:pt-32">
      {category ? (
        <p className="mb-6 break-words text-xs tracking-[0.3em] text-cream/50 sm:mb-8">
          {category.title.toUpperCase()}
        </p>
      ) : null}
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-card ${
                index === 0 ? "col-span-2" : ""
              }`}
            >
              <Image
                src={urlForImage(image).width(1000).height(1000).fit("crop").url()}
                alt={title}
                fill
                sizes={
                  index === 0
                    ? "(min-width: 1024px) 50vw, 100vw"
                    : "(min-width: 1024px) 25vw, 50vw"
                }
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                priority={index === 0}
                loading={index === 0 ? undefined : "lazy"}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 sm:gap-8">
          <div>
            <h1 className="break-words font-display text-2xl text-cream sm:text-3xl md:text-4xl">
              {title}
            </h1>
            {shortDescription ? (
              <p className="mt-3 break-words text-base text-cream/60">
                {shortDescription}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-4">
            {hasPrice ? (
              hasDiscount ? (
                <>
                  <span className="text-2xl font-semibold text-white sm:text-3xl">
                    {salePrice} ₽
                  </span>
                  <span className="text-lg text-cream/40 line-through sm:text-xl">
                    {price} ₽
                  </span>
                </>
              ) : (
                <span className="text-2xl font-semibold text-white sm:text-3xl">
                  {price} ₽
                </span>
              )
            ) : (
              <span className="text-base text-cream/50">Цена по запросу</span>
            )}
          </div>

          <p className="text-sm text-cream/50">
            {PRODUCT_AVAILABILITY_LABELS[availability]}
          </p>

          <div className="hidden flex-col gap-3 md:flex">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`w-fit ${GOLD_BUTTON_CLASS}`}>
              Заказать через WhatsApp
            </a>
            <p className="text-xs text-cream/40">
              Можно посмотреть товар вживую в нашем магазине перед покупкой.
            </p>
          </div>

          {description.length > 0 ? (
            <div className="space-y-4 border-t border-white/10 pt-6 text-sm leading-relaxed text-cream/70 sm:pt-8">
              <PortableText value={description} />
            </div>
          ) : null}

          {specs.length > 0 ? (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 text-sm sm:pt-8">
              {specs.map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-cream/50">{label}</dt>
                  <dd className="break-words text-cream">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-ink/95 p-3 backdrop-blur-sm md:hidden">
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`w-full ${GOLD_BUTTON_CLASS}`}>
          Уточнить наличие в WhatsApp
        </a>
      </div>
    </div>
  );
}
