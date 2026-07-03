'use client';

import { motion } from 'framer-motion';
import { Phone, Send, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import type { Boutique, Branch } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button from '@/components/ui/Button';

interface BoutiqueInfoProps {
  boutique: Boutique;
  branches: Branch[];
}

export default function BoutiqueInfo({ boutique, branches }: BoutiqueInfoProps) {
  return (
    <section className="section-luxury bg-[var(--color-bg-tertiary)]">
      <div className="luxury-container">
        {/* Section Header */}
        <AnimatedSection>
          <div className="section-header">
            <p className="text-overline mb-3">About Us</p>
            <h2>Visit Our Boutique</h2>
            <div className="luxury-divider luxury-divider-center" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* About */}
          <AnimatedSection direction="left">
            <div>
              <h3 className="font-display text-2xl md:text-3xl mb-4 text-[var(--color-text-primary)]">
                {boutique.name}
              </h3>
              {boutique.tagline && (
                <p className="text-editorial text-lg text-[var(--color-accent-gold)] mb-6">
                  {boutique.tagline}
                </p>
              )}
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
                {boutique.description}
              </p>

              {/* Contact Actions */}
              <div className="flex flex-wrap gap-3">
                {boutique.phone && (
                  <a href={`tel:${boutique.phone}`}>
                    <Button variant="outline" size="sm" icon={<Phone size={15} />}>
                      Call Us
                    </Button>
                  </a>
                )}
                {boutique.telegram && (
                  <a href={`https://t.me/${boutique.telegram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" icon={<Send size={15} />}>
                      Telegram
                    </Button>
                  </a>
                )}
                {boutique.whatsapp && (
                  <a href={`https://wa.me/${boutique.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" icon={<MessageCircle size={15} />}>
                      WhatsApp
                    </Button>
                  </a>
                )}
                {boutique.email && (
                  <a href={`mailto:${boutique.email}`}>
                    <Button variant="outline" size="sm" icon={<Mail size={15} />}>
                      Email
                    </Button>
                  </a>
                )}
              </div>

              {/* Social Media */}
              {boutique.socialMedia && (
                <div className="mt-8 pt-6 border-t border-[var(--color-border-secondary)]">
                  <p className="text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)] font-sans mb-3">
                    Follow Us
                  </p>
                  <div className="flex gap-3">
                    {boutique.socialMedia.instagram && (
                      <a
                        href={boutique.socialMedia.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full border border-[var(--color-border-primary)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-accent-gold)] transition-colors"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                      </a>
                    )}
                    {boutique.socialMedia.facebook && (
                      <a
                        href={boutique.socialMedia.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full border border-[var(--color-border-primary)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-accent-gold)] hover:border-[var(--color-accent-gold)] transition-colors"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Branches */}
          <AnimatedSection direction="right">
            <div className="space-y-5">
              {branches.map((branch) => (
                <motion.div
                  key={branch.id}
                  className="luxury-card p-5 md:p-6"
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-accent-gold-light)] flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-[var(--color-accent-gold)]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-display text-lg text-[var(--color-text-primary)]">
                          {branch.name}
                        </h4>
                        {branch.isMain && (
                          <span className="text-[9px] tracking-wider uppercase bg-[var(--color-accent-gold)] text-white px-2 py-0.5 rounded-full font-sans font-semibold">
                            Main
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)] mb-2">{branch.address}</p>
                      {branch.hours && (
                        <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
                          <Clock size={12} />
                          <span>{branch.hours}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)] mt-1">
                        <Phone size={12} />
                        <a href={`tel:${branch.phone}`} className="hover:text-[var(--color-accent-gold)] transition-colors">
                          {branch.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
