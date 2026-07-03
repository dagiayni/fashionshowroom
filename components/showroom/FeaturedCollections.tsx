'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Collection } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface FeaturedCollectionsProps {
  collections: Collection[];
  boutiqueSlug: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function FeaturedCollections({
  collections,
  boutiqueSlug,
  sectionTitle = 'Featured Collections',
  sectionSubtitle = 'Curated selections for every occasion',
}: FeaturedCollectionsProps) {
  const featured = collections.filter((c) => c.featured).slice(0, 4);

  return (
    <section className="section-luxury">
      <div className="luxury-container">
        {/* Section Header */}
        <AnimatedSection>
          <div className="section-header">
            <p className="text-overline mb-3">Collections</p>
            <h2>{sectionTitle}</h2>
            <div className="luxury-divider luxury-divider-center" />
            <p>{sectionSubtitle}</p>
          </div>
        </AnimatedSection>

        {/* Collections Grid — Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {featured.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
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
                <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)]">
                  <img
                    src={collection.coverImage}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-sans mb-1.5">
                      {collection.productCount} pieces
                    </p>
                    <h3 className="font-display text-xl md:text-2xl text-white mb-2">
                      {collection.name}
                    </h3>
                    <div className="flex items-center gap-2 text-white/70 text-xs font-sans tracking-wider uppercase group-hover:text-[var(--color-accent-gold)] transition-colors">
                      <span>Explore</span>
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
