'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { demoLookbooks, demoProducts } from '@/data/mock';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ProductCard from '@/components/showroom/ProductCard';

export default function LookbookDetailPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const slug = params.slug as string;

  const lookbook = demoLookbooks.find((l) => l.slug === slug);
  
  if (!lookbook) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-primary)] mb-4">Lookbook Not Found</h1>
          <Link href={`/${boutiqueSlug}/lookbooks`} className="text-[var(--color-accent-gold)] font-sans text-sm hover:underline">
            ← Back to Lookbooks
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 md:pb-16 bg-[var(--color-bg-primary)]">
      {/* Editorial Header */}
      <div className="pt-24 pb-12 md:py-24 luxury-container text-center max-w-4xl mx-auto">
        <AnimatedSection>
          {lookbook.season && (
            <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-accent-gold)] font-sans mb-6">
              {lookbook.season}
            </p>
          )}
          <h1 className="font-display text-5xl md:text-7xl text-[var(--color-text-primary)] mb-8">
            {lookbook.title}
          </h1>
          <p className="text-editorial text-xl md:text-2xl text-[var(--color-text-secondary)] leading-relaxed">
            {lookbook.description}
          </p>
        </AnimatedSection>
      </div>

      {/* Lookbook Layout */}
      <div className="luxury-container">
        <div className="space-y-16 md:space-y-32">
          {lookbook.items.map((item, index) => {
            const isReversed = index % 2 !== 0;
            const p1 = item.taggedProducts?.[0] ? demoProducts.find(p => p.id === item.taggedProducts![0]) : null;
            const p2 = item.taggedProducts?.[1] ? demoProducts.find(p => p.id === item.taggedProducts![1]) : null;
            
            return (
              <div key={item.id} className={`flex flex-col md:flex-row gap-8 items-center ${isReversed ? 'md:flex-row-reverse' : ''}`}>
                <AnimatedSection direction={isReversed ? 'right' : 'left'} className="flex-1 w-full relative">
                  <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)] relative">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                    {item.caption && (
                      <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md text-white p-4 max-w-sm rounded-[var(--radius-md)]">
                        <p className="text-editorial">{item.caption}</p>
                      </div>
                    )}
                  </div>
                </AnimatedSection>
                
                {(p1 || p2) && (
                  <AnimatedSection direction={isReversed ? 'left' : 'right'} className="flex-1 w-full max-w-md mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {p1 && <ProductCard product={p1} boutiqueSlug={boutiqueSlug} />}
                      {p2 && <ProductCard product={p2} boutiqueSlug={boutiqueSlug} />}
                    </div>
                  </AnimatedSection>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
