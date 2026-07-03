'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Outfit, Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface OutfitDisplayProps {
  outfits: Outfit[];
  allProducts: Product[];
  boutiqueSlug: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function OutfitDisplay({
  outfits,
  allProducts,
  boutiqueSlug,
  sectionTitle = 'Complete the Look',
  sectionSubtitle = 'Expertly styled ensembles for every occasion',
}: OutfitDisplayProps) {
  const getProduct = (productId: string) => allProducts.find((p) => p.id === productId);

  return (
    <section className="section-luxury bg-[var(--color-bg-tertiary)]">
      <div className="luxury-container">
        {/* Section Header */}
        <AnimatedSection>
          <div className="section-header">
            <p className="text-overline mb-3">Styled Looks</p>
            <h2>{sectionTitle}</h2>
            <div className="luxury-divider luxury-divider-center" />
            <p>{sectionSubtitle}</p>
          </div>
        </AnimatedSection>

        {/* Outfits */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {outfits.slice(0, 3).map((outfit, index) => (
            <motion.div
              key={outfit.id}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Outfit Cover */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)] mb-5">
                <img
                  src={outfit.coverImage}
                  alt={outfit.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Outfit Label */}
                <div className="absolute bottom-4 left-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-sans mb-1">
                    Look #{String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-xl text-white">{outfit.name}</h3>
                </div>
              </div>

              {/* Outfit Items */}
              <div className="space-y-3">
                {outfit.products.map((op) => {
                  const product = getProduct(op.productId);
                  if (!product) return null;
                  return (
                    <Link
                      key={op.id}
                      href={`/${boutiqueSlug}/products/${product.slug}`}
                      className="flex items-center gap-3 p-2 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-elevated)] transition-colors group/item"
                    >
                      <div className="w-12 h-12 rounded-[var(--radius-sm)] overflow-hidden flex-shrink-0">
                        <img
                          src={product.images[0]?.url}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] tracking-[0.15em] uppercase text-[var(--color-accent-gold)] font-sans">
                          {op.label}
                        </p>
                        <p className="text-sm font-sans text-[var(--color-text-primary)] truncate group-hover/item:text-[var(--color-accent-gold)] transition-colors">
                          {product.name}
                        </p>
                      </div>
                      <p className="text-sm font-sans font-medium text-[var(--color-text-secondary)] flex-shrink-0">
                        {formatPrice(product.price, product.currency)}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
