'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useFavoritesStore } from '@/lib/store';
import { demoProducts } from '@/data/mock';
import ProductCard from '@/components/showroom/ProductCard';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';
import type { Product } from '@/types';

export default function FavoritesPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const t = useTranslation();
  const { favorites } = useFavoritesStore();
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setFavoriteProducts(demoProducts.filter(p => favorites.includes(p.id)));
  }, [favorites]);

  // Prevent hydration mismatch for localStorage data
  if (!isMounted) return null;

  return (
    <div className="min-h-screen pt-24 pb-32 md:pb-16 bg-[var(--color-bg-primary)]">
      <div className="luxury-container">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center mb-12 md:mb-16">
            <h1 className="font-display text-[var(--text-h1)] text-[var(--color-text-primary)]">
              {t('nav.favorites')}
            </h1>
            <div className="luxury-divider luxury-divider-center" />
            <p className="text-editorial text-[var(--color-text-tertiary)] text-lg">
              Your personal selection of pieces
            </p>
          </div>
        </AnimatedSection>

        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {favoriteProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                boutiqueSlug={boutiqueSlug}
                index={index}
              />
            ))}
          </div>
        ) : (
          <AnimatedSection delay={0.2}>
            <div className="text-center py-20 px-4">
              <div className="w-20 h-20 bg-[var(--color-bg-tertiary)] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <h2 className="font-display text-2xl text-[var(--color-text-primary)] mb-3">No favorites yet</h2>
              <p className="text-sm text-[var(--color-text-secondary)] font-sans max-w-sm mx-auto mb-8">
                Explore our collections and save your favorite pieces to view them later.
              </p>
              <Link 
                href={`/${boutiqueSlug}/products`}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-sans font-medium tracking-[0.08em] uppercase bg-[var(--color-accent-gold)] text-white hover:bg-[var(--color-accent-gold-hover)] transition-colors"
              >
                Start Exploring
              </Link>
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}
