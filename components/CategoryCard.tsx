import Image from "next/image";
import Link from "next/link";

import { VaseIcon } from "@/components/icons";
import { urlForImage } from "@/sanity/lib/image";
import type { CategorySummary } from "@/sanity/lib/queries";

export function CategoryCard({ category }: { category: CategorySummary }) {
  const { title, image, description } = category;

  return (
    <Link
      href="/catalog"
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-[0_20px_40px_-24px_rgba(0,0,0,0.8)] transition-transform duration-300 active:scale-[0.98] md:hover:shadow-[0_28px_60px_-20px_rgba(201,162,39,0.25)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ring-white/5 transition-all duration-300 group-active:ring-gold/60 md:group-hover:ring-gold/60" />
        {image ? (
          <Image
            src={urlForImage(image).width(600).height(750).fit("crop").url()}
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
      </div>
      <div className="flex flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
        <h3 className="line-clamp-2 min-h-[2.5rem] break-words font-display text-base leading-tight text-cream sm:text-lg">
          {title}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] break-words text-sm text-cream/50">
          {description || " "}
        </p>
      </div>
    </Link>
  );
}
