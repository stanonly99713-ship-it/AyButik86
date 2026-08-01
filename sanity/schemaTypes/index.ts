import type { SchemaTypeDefinition } from "sanity";

import { category } from "./category";
import { homePage } from "./homePage";
import { product } from "./product";
import { siteSettings } from "./siteSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product, category, homePage, siteSettings],
};
