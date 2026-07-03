'use client';

import { useParams } from 'next/navigation';
import { demoOutfits, demoProducts } from '@/data/mock';
import OutfitDisplay from '@/components/showroom/OutfitDisplay';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';

export default function OutfitsPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const t = useTranslation();

  return (
    <div className="min-h-screen pt-24 pb-32 md:pb-16 bg-[var(--color-bg-primary)]">
      <div className="luxury-container">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline mb-3">Styled by Experts</p>
            <h1 className="font-display text-[var(--text-h1)] text-[var(--color-text-primary)]">
              {t('nav.outfits')}
            </h1>
            <div className="luxury-divider luxury-divider-center" />
            <p className="text-editorial text-[var(--color-text-tertiary)] text-lg">
              Complete looks curated just for you
            </p>
          </div>
        </AnimatedSection>

        {/* Use the existing OutfitDisplay component without the section wrapper styles */}
        <div className="-mx-4 sm:mx-0">
          <OutfitDisplay 
            outfits={demoOutfits} 
            allProducts={demoProducts} 
            boutiqueSlug={boutiqueSlug} 
            sectionTitle=""
            sectionSubtitle=""
          />
        </div>
      </div>
    </div>
  );
}
