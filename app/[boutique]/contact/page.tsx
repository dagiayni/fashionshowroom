'use client';

import { useParams } from 'next/navigation';
import { demoBoutique, demoBranches } from '@/data/mock';
import BoutiqueInfo from '@/components/showroom/BoutiqueInfo';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';

export default function ContactPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const t = useTranslation();

  return (
    <div className="min-h-screen pt-24 pb-32 md:pb-16 bg-[var(--color-bg-primary)]">
      <div className="luxury-container mb-16">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center">
            <h1 className="font-display text-[var(--text-h1)] text-[var(--color-text-primary)]">
              {t('nav.contact')}
            </h1>
            <div className="luxury-divider luxury-divider-center" />
            <p className="text-editorial text-[var(--color-text-tertiary)] text-lg">
              Get in touch or visit our showrooms
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Reuse BoutiqueInfo which already has contact details & branches */}
      <BoutiqueInfo boutique={demoBoutique} branches={demoBranches} />
    </div>
  );
}
