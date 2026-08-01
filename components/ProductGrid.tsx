"use client";

import { motion } from "framer-motion";

import { ProductCard } from "@/components/ProductCard";
import type { ProductListItem } from "@/sanity/lib/queries";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ProductGrid({ products }: { products: ProductListItem[] }) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-cream/50">
        Товары не найдены.
      </p>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4"
    >
      {products.map((product) => (
        <motion.div key={product._id} variants={itemVariants} className="min-w-0">
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
