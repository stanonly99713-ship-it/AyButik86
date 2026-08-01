import type { SanityImageSource } from "@sanity/image-url";
import { defineQuery } from "next-sanity";
import type { PortableTextBlock } from "sanity";

export type ProductLabel = "none" | "new" | "bestseller" | "limited";
export type ProductAvailability = "in_stock" | "on_order" | "out_of_stock";

export const PRODUCT_LABELS: Record<ProductLabel, string> = {
  none: "",
  new: "Новинка",
  bestseller: "Хит продаж",
  limited: "Ограниченная серия",
};

export const PRODUCT_AVAILABILITY_LABELS: Record<ProductAvailability, string> = {
  in_stock: "В наличии",
  on_order: "Под заказ",
  out_of_stock: "Нет в наличии",
};

export interface ProductListItem {
  _id: string;
  title: string;
  slug: string;
  price: number;
  salePrice: number | null;
  label: ProductLabel | null;
  availability: ProductAvailability;
  image: SanityImageSource | null;
}

export interface ProductDimensions {
  diameterCm?: number;
  heightCm?: number;
  volumeMl?: number;
}

export interface ProductDetail {
  _id: string;
  title: string;
  slug: string;
  images: SanityImageSource[];
  price: number;
  salePrice: number | null;
  label: ProductLabel | null;
  availability: ProductAvailability;
  brand: string | null;
  shortDescription: string | null;
  description: PortableTextBlock[];
  material: string | null;
  color: string | null;
  dimensions: ProductDimensions | null;
  setQuantity: number | null;
  dishwasherSafe: boolean | null;
  microwaveSafe: boolean | null;
  countryOfOrigin: string | null;
  category: { title: string; slug: string } | null;
}

export interface CategorySummary {
  _id: string;
  title: string;
  slug: string;
  image: SanityImageSource | null;
  description: string | null;
}

export interface SocialLink {
  platform: "instagram" | "vk" | "telegram" | "whatsapp";
  url: string;
}

export interface SiteSettings {
  shopName: string;
  logo: SanityImageSource | null;
  favicon: SanityImageSource | null;
  phone: string;
  whatsapp: string | null;
  contactEmail: string | null;
  instagram: string | null;
  address: string;
  mapLink: string | null;
  workingHours: string;
  socialLinks: SocialLink[];
  defaultSeoTitle: string | null;
  defaultSeoDescription: string | null;
}

export interface HomePage {
  heroImage: SanityImageSource | null;
  heroTitle: string;
  heroSubtitle: string | null;
  heroButtonText: string | null;
  heroButtonLink: { title: string; slug: string } | null;
  categoryBlocks: CategorySummary[];
  featuredProducts: ProductListItem[];
  brandStatementTitle: string | null;
  brandStatementText: string | null;
  brandStatementImage: SanityImageSource | null;
}

// Все опубликованные товары.
export const productsQuery = defineQuery(`
  *[_type == "product" && isPublished == true] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    price,
    salePrice,
    label,
    availability,
    "image": images[0]
  }
`);

// Один опубликованный товар по slug.
export const productBySlugQuery = defineQuery(`
  *[_type == "product" && slug.current == $slug && isPublished == true][0] {
    _id,
    title,
    "slug": slug.current,
    images,
    price,
    salePrice,
    label,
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
    "category": category->{ title, "slug": slug.current }
  }
`);

// Все категории.
export const categoriesQuery = defineQuery(`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    image,
    description
  }
`);

// Настройки сайта (singleton).
export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0] {
    shopName,
    logo,
    favicon,
    phone,
    whatsapp,
    contactEmail,
    instagram,
    address,
    mapLink,
    workingHours,
    socialLinks,
    defaultSeoTitle,
    defaultSeoDescription
  }
`);

// Данные главной страницы (singleton).
export const homePageQuery = defineQuery(`
  *[_type == "homePage"][0] {
    heroImage,
    heroTitle,
    heroSubtitle,
    heroButtonText,
    "heroButtonLink": heroButtonLink->{ title, "slug": slug.current },
    "categoryBlocks": categoryBlocks[]->{
      _id,
      title,
      "slug": slug.current,
      image,
      description
    },
    "featuredProducts": featuredProducts[]->{
      _id,
      title,
      "slug": slug.current,
      price,
      salePrice,
      label,
      availability,
      "image": images[0]
    },
    brandStatementTitle,
    brandStatementText,
    brandStatementImage
  }
`);
