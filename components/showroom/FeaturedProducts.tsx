'use client';

import Link from 'next/link';
import type { Product } from '@/types';
import ProductCard from './ProductCard';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
  products: Product[];
  boutiqueSlug: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
  overline?: string;
  showViewAll?: boolean;
}

export default function FeaturedProducts({
  products,
  boutiqueSlug,
  sectionTitle = 'Featured Products',
  sectionSubtitle = 'Handpicked pieces from our latest arrivals',
  overline = 'Curated',
  showViewAll = true,
}: FeaturedProductsProps) {
  return (
    <section className="section-luxury">
      <div className="luxury-container">
        {/* Section Header */}
        <AnimatedSection>
          <div className="section-header">
            <p className="text-overline mb-3">{overline}</p>
            <h2>{sectionTitle}</h2>
            <div className="luxury-divider luxury-divider-center" />
            <p>{sectionSubtitle}</p>
          </div>
        </AnimatedSection>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              boutiqueSlug={boutiqueSlug}
              index={index}
            />
          ))}
        </div>

        {/* View All Link */}
        {showViewAll && (
          <AnimatedSection delay={0.3}>
            <div className="text-center mt-12">
              <Link
                href={`/${boutiqueSlug}/products`}
                className="group inline-flex items-center gap-2 text-sm font-sans font-medium tracking-[0.1em] uppercase text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] transition-colors"
              >
                <span>View All Products</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
