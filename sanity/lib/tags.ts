export const PRODUCTS_TAG = "products";
export const CATEGORIES_TAG = "categories";
export const HOME_PAGE_TAG = "homePage";
export const SITE_SETTINGS_TAG = "siteSettings";

export function productTag(slug: string): string {
  return `product:${slug}`;
}
