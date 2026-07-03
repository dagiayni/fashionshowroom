'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { demoCollections } from '@/data/mock';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';

export default function CollectionsPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const t = useTranslation();

  return (
    <div className="min-h-screen pt-24 pb-32 md:pb-16">
      <div className="luxury-container">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline mb-3">Curated</p>
            <h1 className="font-display text-[var(--text-h1)] text-[var(--color-text-primary)]">
              {t('nav.collections')}
            </h1>
            <div className="luxury-divider luxury-divider-center" />
            <p className="text-editorial text-[var(--color-text-tertiary)] text-lg">
              Explore our curated collections for every occasion
            </p>
          </div>
        </AnimatedSection>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {demoCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={`/${boutiqueSlug}/collections/${collection.slug}`}
                className="group block relative"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-[var(--radius-lg)]">
                  <img
                    src={collection.coverImage}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                    <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-white/70 font-sans mb-2">
                      {collection.productCount} pieces
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl text-white mb-3">
                      {collection.name}
                    </h2>
                    <p className="text-editorial text-white/80 mb-6 max-w-md hidden md:block">
                      {collection.description}
                    </p>
                    <div className="flex items-center gap-2 text-white/70 text-xs md:text-sm font-sans tracking-wider uppercase group-hover:text-[var(--color-accent-gold)] transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
