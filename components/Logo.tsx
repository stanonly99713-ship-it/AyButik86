import Image from "next/image";
import Link from "next/link";

import { urlForImage } from "@/sanity/lib/image";
import type { SiteSettings } from "@/sanity/lib/queries";

export function Logo({
  logo,
  shopName,
}: {
  logo: SiteSettings["logo"];
  shopName?: string | null;
}) {
  const label = shopName || "АЙБУТИК";

  if (logo) {
    return (
      <Link
        href="/"
        aria-label={label}
        className="relative block h-8 w-28 shrink-0 sm:h-10 sm:w-36"
      >
        <Image
          src={urlForImage(logo).width(300).url()}
          alt={label}
          fill
          priority
          sizes="(max-width: 640px) 112px, 144px"
          className="object-contain object-left"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="font-display text-lg tracking-[0.15em] text-cream sm:text-xl sm:tracking-[0.2em]"
    >
      {label.toUpperCase()}
    </Link>
  );
}
