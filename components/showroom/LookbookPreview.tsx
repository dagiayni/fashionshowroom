'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Lookbook } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface LookbookPreviewProps {
  lookbooks: Lookbook[];
  boutiqueSlug: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function LookbookPreview({
  lookbooks,
  boutiqueSlug,
  sectionTitle = 'Lookbooks',
  sectionSubtitle = 'Editorial fashion stories worth exploring',
}: LookbookPreviewProps) {
  return (
    <section className="section-luxury">
      <div className="luxury-container">
        {/* Section Header */}
        <AnimatedSection>
          <div className="section-header">
            <p className="text-overline mb-3">Editorial</p>
            <h2>{sectionTitle}</h2>
            <div className="luxury-divider luxury-divider-center" />
            <p>{sectionSubtitle}</p>
          </div>
        </AnimatedSection>

        {/* Lookbooks — Magazine Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {lookbooks.slice(0, 3).map((lookbook, index) => (
            <motion.div
              key={lookbook.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.12,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}
            >
              <Link
                href={`/${boutiqueSlug}/lookbooks/${lookbook.slug}`}
                className="group block relative h-full"
              >
                <div className={`relative overflow-hidden rounded-[var(--radius-lg)] ${
                  index === 0 ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'
                }`}>
                  <img
                    src={lookbook.coverImage}
                    alt={lookbook.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    {lookbook.season && (
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent-gold)] font-sans mb-2">
                        {lookbook.season}
                      </p>
                    )}
                    <h3 className={`font-display text-white mb-2 ${
                      index === 0 ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'
                    }`}>
                      {lookbook.title}
                    </h3>
                    {index === 0 && (
                      <p className="text-editorial text-white/70 mb-4 max-w-md hidden md:block">
                        {lookbook.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-white/60 text-xs font-sans tracking-wider uppercase group-hover:text-[var(--color-accent-gold)] transition-colors">
                      <span>Explore</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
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
