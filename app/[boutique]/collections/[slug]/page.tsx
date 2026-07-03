'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { demoCollections, demoProducts } from '@/data/mock';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ProductCard from '@/components/showroom/ProductCard';

export default function CollectionDetailPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const slug = params.slug as string;

  const collection = demoCollections.find((c) => c.slug === slug);
  
  if (!collection) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-primary)] mb-4">Collection Not Found</h1>
          <Link href={`/${boutiqueSlug}/collections`} className="text-[var(--color-accent-gold)] font-sans text-sm hover:underline">
            ← Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  const collectionProducts = demoProducts.filter((p) => p.collectionId === collection.id);

  return (
    <div className="min-h-screen pb-32 md:pb-16">
      {/* Hero Header */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <motion.img
          src={collection.coverImage}
          alt={collection.name}
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white p-6 max-w-3xl">
            <AnimatedSection>
              <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-sans mb-4 text-white/80">
                Collection
              </p>
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl mb-6">
                {collection.name}
              </h1>
              <p className="text-editorial text-lg md:text-xl text-white/90">
                {collection.description}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <div className="luxury-container mt-16 md:mt-24">
        {/* Breadcrumb & Count */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <nav className="flex items-center gap-2 text-xs font-sans text-[var(--color-text-muted)]">
              <Link href={`/${boutiqueSlug}`} className="hover:text-[var(--color-accent-gold)] transition-colors">Home</Link>
              <span>/</span>
              <Link href={`/${boutiqueSlug}/collections`} className="hover:text-[var(--color-accent-gold)] transition-colors">Collections</Link>
              <span>/</span>
              <span className="text-[var(--color-text-secondary)]">{collection.name}</span>
            </nav>
            <p className="text-sm font-sans text-[var(--color-text-muted)]">
              {collectionProducts.length} pieces
            </p>
          </div>
        </AnimatedSection>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {collectionProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              boutiqueSlug={boutiqueSlug}
              index={index}
            />
          ))}
        </div>
        
        {collectionProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[var(--color-text-muted)] font-sans">No products found in this collection.</p>
          </div>
        )}
      </div>
    </div>
  );
}
