'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { demoLookbooks } from '@/data/mock';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';

export default function LookbooksPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const t = useTranslation();

  return (
    <div className="min-h-screen pt-24 pb-32 md:pb-16">
      <div className="luxury-container">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline mb-3">Editorial</p>
            <h1 className="font-display text-[var(--text-h1)] text-[var(--color-text-primary)]">
              {t('nav.lookbooks')}
            </h1>
            <div className="luxury-divider luxury-divider-center" />
            <p className="text-editorial text-[var(--color-text-tertiary)] text-lg">
              Visual stories and editorial campaigns
            </p>
          </div>
        </AnimatedSection>

        {/* Lookbooks Magazine Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {demoLookbooks.map((lookbook, index) => (
            <motion.div
              key={lookbook.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}
            >
              <Link
                href={`/${boutiqueSlug}/lookbooks/${lookbook.slug}`}
                className="group block relative h-full"
              >
                <div className={`relative overflow-hidden rounded-[var(--radius-lg)] ${
                  index === 0 ? 'aspect-[4/5] md:aspect-auto md:h-full min-h-[500px]' : 'aspect-[4/5]'
                }`}>
                  <img
                    src={lookbook.coverImage}
                    alt={lookbook.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                    {lookbook.season && (
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent-gold)] font-sans mb-3">
                        {lookbook.season}
                      </p>
                    )}
                    <h2 className={`font-display text-white mb-3 ${
                      index === 0 ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'
                    }`}>
                      {lookbook.title}
                    </h2>
                    {index === 0 && (
                      <p className="text-editorial text-white/80 mb-6 max-w-md hidden md:block">
                        {lookbook.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-white/70 text-xs font-sans tracking-wider uppercase group-hover:text-[var(--color-accent-gold)] transition-colors">
                      <span>View Lookbook</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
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
