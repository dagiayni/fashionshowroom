'use client';

import Link from 'next/link';
import { Send, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Boutique } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';

interface FooterProps {
  boutique: Boutique;
  boutiqueSlug: string;
}

export default function Footer({ boutique, boutiqueSlug }: FooterProps) {
  const t = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { href: `/${boutiqueSlug}/products`, label: t('nav.products') },
    { href: `/${boutiqueSlug}/collections`, label: t('nav.collections') },
    { href: `/${boutiqueSlug}/lookbooks`, label: t('nav.lookbooks') },
    { href: `/${boutiqueSlug}/outfits`, label: t('nav.outfits') },
    { href: `/${boutiqueSlug}/stories`, label: t('nav.stories') },
  ];

  const customerLinks = [
    { href: `/${boutiqueSlug}/favorites`, label: t('nav.favorites') },
    { href: `/${boutiqueSlug}/contact`, label: t('nav.contact') },
  ];

  return (
    <footer className="relative bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-secondary)]">
      {/* Decorative Gold Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent-gold)] to-transparent opacity-40" />

      <div className="luxury-container">
        {/* Main Footer Content */}
        <div className="pt-16 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <AnimatedSection className="lg:col-span-1">
            <div>
              <Link href={`/${boutiqueSlug}`}>
                <h3 className="font-display text-2xl text-[var(--color-text-primary)] mb-3">
                  {boutique.name}
                </h3>
              </Link>
              {boutique.tagline && (
                <p className="text-editorial text-[var(--color-accent-gold)] mb-4">
                  {boutique.tagline}
                </p>
              )}
              <p className="text-sm text-[var(--color-text-tertiary)] leading-relaxed mb-6 max-w-xs">
                {boutique.description?.slice(0, 150)}...
              </p>

              {/* Social Media */}
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] font-sans mb-3">
                  {t('footer.followUs')}
                </p>
                <div className="flex gap-2.5">
                  {boutique.socialMedia?.instagram && (
                    <a
                      href={boutique.socialMedia.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-[var(--color-border-primary)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-accent-gold)] transition-all duration-300"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </a>
                  )}
                  {boutique.socialMedia?.facebook && (
                    <a
                      href={boutique.socialMedia.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-[var(--color-border-primary)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-accent-gold)] transition-all duration-300"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                    </a>
                  )}
                  {boutique.telegram && (
                    <a
                      href={`https://t.me/${boutique.telegram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-[var(--color-border-primary)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-accent-gold)] transition-all duration-300"
                    >
                      <Send size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Quick Links */}
          <AnimatedSection delay={0.1}>
            <div>
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-primary)] font-sans font-semibold mb-5">
                {t('footer.quickLinks')}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] transition-colors font-sans"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Customer Care */}
          <AnimatedSection delay={0.15}>
            <div>
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-primary)] font-sans font-semibold mb-5">
                {t('footer.customerCare')}
              </h4>
              <ul className="space-y-3">
                {customerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] transition-colors font-sans"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Newsletter */}
          <AnimatedSection delay={0.2}>
            <div>
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-primary)] font-sans font-semibold mb-5">
                {t('footer.newsletter')}
              </h4>
              <p className="text-sm text-[var(--color-text-tertiary)] mb-4 leading-relaxed">
                Stay updated with our latest collections and exclusive offers.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex gap-2"
              >
                <input
                  type="email"
                  placeholder={t('footer.newsletterPlaceholder')}
                  className="flex-1 min-w-0 px-4 py-2.5 text-sm font-sans bg-[var(--color-bg-tertiary)] border border-[var(--color-border-secondary)] rounded-full text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-sans font-medium tracking-[0.1em] uppercase bg-[var(--color-accent-gold)] text-white rounded-full hover:bg-[var(--color-accent-gold-hover)] transition-colors cursor-pointer"
                >
                  {t('footer.subscribe')}
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[var(--color-border-secondary)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-muted)] font-sans">
            © {new Date().getFullYear()} {boutique.name}. {t('footer.allRightsReserved')}.
          </p>
          <p className="text-xs text-[var(--color-text-muted)] font-sans">
            {t('footer.poweredBy')}
          </p>
        </div>
      </div>

      {/* Back to Top */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[var(--color-accent-gold)] text-white flex items-center justify-center shadow-[var(--shadow-elevated)] cursor-pointer hover:bg-[var(--color-accent-gold-hover)] transition-colors"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
}
