'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useFavoritesStore } from '@/lib/store';
import { getCollectionName } from '@/data/mock';
import Badge from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
  boutiqueSlug: string;
  index?: number;
}

export default function ProductCard({ product, boutiqueSlug, index = 0 }: ProductCardProps) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorited = isFavorite(product.id);
  const collectionName = getCollectionName(product.collectionId);

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        delay: index * 0.08,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Image Container */}
      <Link href={`/${boutiqueSlug}/products/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-tertiary)]">
          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            loading="lazy"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.featured && <Badge variant="gold">Featured</Badge>}
            {product.tags?.includes('new') && <Badge variant="success">New</Badge>}
          </div>

          {/* Quick View on Hover */}
          <motion.div
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
          >
            <div className="bg-white/90 backdrop-blur-sm text-[#1A1A1A] text-center py-2.5 rounded-full text-xs font-sans font-medium tracking-[0.1em] uppercase">
              Quick View
            </div>
          </motion.div>
        </div>
      </Link>

      {/* Favorite Button */}
      <motion.button
        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-white hover:scale-110"
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(product.id);
        }}
        whileTap={{ scale: 0.85 }}
      >
        <Heart
          size={16}
          className={favorited ? 'fill-[var(--color-accent-ruby)] text-[var(--color-accent-ruby)]' : 'text-[#1A1A1A]/60'}
        />
      </motion.button>

      {/* Product Info */}
      <div className="mt-4 space-y-1.5">
        {/* Collection */}
        {collectionName && (
          <p className="text-[11px] font-sans font-medium tracking-[0.15em] uppercase text-[var(--color-accent-gold)]">
            {collectionName}
          </p>
        )}

        {/* Name */}
        <Link href={`/${boutiqueSlug}/products/${product.slug}`}>
          <h3 className="font-display text-base md:text-lg text-[var(--color-text-primary)] line-clamp-1 hover:text-[var(--color-accent-gold)] transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <p className="font-sans text-sm font-medium text-[var(--color-text-secondary)]">
          {formatPrice(product.price, product.currency)}
        </p>

        {/* Colors (mini swatches) */}
        {product.colors.length > 1 && (
          <div className="flex gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color.id}
                className="w-3.5 h-3.5 rounded-full border border-[var(--color-border-primary)]"
                style={{ backgroundColor: color.code }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-[var(--color-text-muted)] self-center">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
