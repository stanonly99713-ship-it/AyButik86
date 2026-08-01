"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { urlForImage } from "@/sanity/lib/image";
import type { HomePage } from "@/sanity/lib/queries";
import { GOLD_BUTTON_CLASS } from "@/lib/styles";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero({ homePage }: { homePage: HomePage | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  const heading = homePage?.heroTitle ?? "Премиальная посуда для вашего дома";
  const subtitle =
    homePage?.heroSubtitle ??
    "Изысканная посуда из Европы и лучшие коллекции для особенных моментов";
  const buttonText = homePage?.heroButtonText ?? "Смотреть коллекцию";

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[85vh] items-end overflow-hidden bg-ink md:min-h-screen"
    >
      <motion.div
        style={{ y: isDesktop ? parallaxY : "0%" }}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        {homePage?.heroImage ? (
          <Image
            src={urlForImage(homePage.heroImage)
              .width(1920)
              .height(1200)
              .fit("crop")
              .url()}
            alt={heading}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-card via-ink to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full flex-col gap-4 px-4 pb-14 sm:gap-6 sm:px-10 sm:pb-28"
      >
        <motion.span
          variants={itemVariants}
          className="text-xs tracking-[0.35em] text-gold sm:text-sm sm:tracking-[0.4em]"
        >
          АЙБУТИК
        </motion.span>
        <motion.h1
          variants={itemVariants}
          className="max-w-3xl break-words font-display text-[2.5rem] leading-[1.1] text-cream sm:text-6xl"
        >
          {heading}
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="max-w-xl break-words text-sm text-cream/70 sm:text-lg"
        >
          {subtitle}
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link href="/catalog" className={GOLD_BUTTON_CLASS}>
            {buttonText}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
