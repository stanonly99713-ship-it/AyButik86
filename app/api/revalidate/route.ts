import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

import {
  CATEGORIES_TAG,
  HOME_PAGE_TAG,
  PRODUCTS_TAG,
  SITE_SETTINGS_TAG,
  productTag,
} from "@/sanity/lib/tags";

interface WebhookPayload {
  _type?: string;
  slug?: string | { current?: string };
}

function extractSlug(payload: WebhookPayload): string | undefined {
  if (typeof payload.slug === "string") return payload.slug;
  if (payload.slug && typeof payload.slug === "object") {
    return payload.slug.current;
  }
  return undefined;
}

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
      true
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: "Недействительная подпись запроса" },
        { status: 401 }
      );
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: "В теле запроса нет _type" },
        { status: 400 }
      );
    }

    const tags: string[] = [];

    switch (body._type) {
      case "product": {
        tags.push(PRODUCTS_TAG, HOME_PAGE_TAG);
        const slug = extractSlug(body);
        if (slug) tags.push(productTag(slug));
        break;
      }
      case "category":
        tags.push(CATEGORIES_TAG, HOME_PAGE_TAG);
        break;
      case "homePage":
        tags.push(HOME_PAGE_TAG);
        break;
      case "siteSettings":
        tags.push(SITE_SETTINGS_TAG);
        break;
      default:
        break;
    }

    // { expire: 0 } forces immediate expiration (vs. stale-while-revalidate
    // with "max"), since this is an external webhook that needs the next
    // request to see fresh data right away.
    tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));

    return NextResponse.json({ revalidated: true, tags, now: Date.now() });
  } catch (error) {
    console.error("Sanity revalidate webhook error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
