'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  image: string;
  boutiqueSlug: string;
}

export default function HeroSection({
  title,
  subtitle,
  cta,
  ctaLink,
  image,
  boutiqueSlug,
}: HeroSectionProps) {
  return (
    <section className="relative h-screen min-h-[600px] max-h-[1000px] w-full overflow-hidden">
      {/* Background Image with Ken Burns */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 20, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 lg:pb-32 luxury-container">
        {/* Overline */}
        <motion.p
          className="text-overline text-[var(--color-accent-gold)] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          New Season 2025
        </motion.p>

        {/* Title */}
        <motion.h1
          className="text-display text-white max-w-3xl mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-editorial text-white/80 text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {subtitle}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href={`/${boutiqueSlug}${ctaLink}`}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-[#1A1A1A] rounded-full font-sans text-sm font-medium tracking-[0.12em] uppercase transition-all duration-300 hover:bg-[var(--color-accent-gold)] hover:text-white hover:shadow-[0_0_40px_rgba(200,169,126,0.3)]"
          >
            <span>{cta}</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-sans">Scroll</span>
        <motion.div
          className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
