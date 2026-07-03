'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, Sun, Moon, Globe, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useThemeStore, useLocaleStore, useFavoritesStore } from '@/lib/store';
import { useTranslation, localeOptions } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface NavbarProps {
  boutiqueSlug: string;
  boutiqueName: string;
  boutiqueLogo?: string;
}

export default function Navbar({ boutiqueSlug, boutiqueName, boutiqueLogo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useThemeStore();
  const { locale, setLocale } = useLocaleStore();
  const favorites = useFavoritesStore((s) => s.favorites);
  const t = useTranslation();

  // Check if on hero page (homepage) for transparent navbar
  const isHomepage = pathname === `/${boutiqueSlug}`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
    document.body.style.overflow = '';
  }, [pathname]);

  const toggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
    document.body.style.overflow = !isMobileOpen ? 'hidden' : '';
  };

  const navLinks = [
    { href: `/${boutiqueSlug}`, label: t('nav.home') },
    { href: `/${boutiqueSlug}/products`, label: t('nav.products') },
    { href: `/${boutiqueSlug}/collections`, label: t('nav.collections') },
    { href: `/${boutiqueSlug}/lookbooks`, label: t('nav.lookbooks') },
    { href: `/${boutiqueSlug}/outfits`, label: t('nav.outfits') },
    { href: `/${boutiqueSlug}/contact`, label: t('nav.contact') },
  ];

  const navBg = isScrolled || !isHomepage
    ? 'bg-[var(--glass-bg-heavy)] backdrop-blur-xl border-b border-[var(--glass-border)] shadow-[var(--shadow-xs)]'
    : 'bg-transparent';

  const textColor = isScrolled || !isHomepage
    ? 'text-[var(--color-text-primary)]'
    : 'text-white';

  return (
    <>
      <motion.nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          navBg
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="luxury-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Mobile Menu + Logo */}
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobile}
                className={cn(
                  'lg:hidden w-10 h-10 flex items-center justify-center rounded-full cursor-pointer transition-colors',
                  textColor,
                  'hover:bg-white/10'
                )}
                aria-label="Toggle menu"
              >
                <Menu size={20} />
              </button>

              {/* Logo */}
              <Link href={`/${boutiqueSlug}`} className="flex items-center gap-2.5">
                {boutiqueLogo ? (
                  <img src={boutiqueLogo} alt={boutiqueName} className="h-8" />
                ) : (
                  <span className={cn('font-display text-xl md:text-2xl tracking-tight', textColor)}>
                    {boutiqueName}
                  </span>
                )}
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative px-4 py-2 text-xs tracking-[0.12em] uppercase font-sans font-medium rounded-full transition-colors duration-300',
                      textColor,
                      isActive
                        ? 'text-[var(--color-accent-gold)]'
                        : 'opacity-80 hover:opacity-100 hover:text-[var(--color-accent-gold)]'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-accent-gold)]"
                        layoutId="nav-indicator"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                className={cn(
                  'w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors',
                  textColor,
                  'hover:bg-white/10'
                )}
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              {/* Favorites */}
              <Link
                href={`/${boutiqueSlug}/favorites`}
                className={cn(
                  'relative w-9 h-9 flex items-center justify-center rounded-full transition-colors',
                  textColor,
                  'hover:bg-white/10'
                )}
                aria-label="Favorites"
              >
                <Heart size={18} />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[var(--color-accent-gold)] text-white text-[9px] font-sans font-bold rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Language Switcher */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className={cn(
                    'w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors',
                    textColor,
                    'hover:bg-white/10'
                  )}
                  aria-label="Change language"
                >
                  <Globe size={18} />
                </button>

                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      className="absolute right-0 top-full mt-2 w-44 glass-card-heavy py-2 shadow-[var(--shadow-elevated)]"
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      {localeOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setLocale(opt.value);
                            setIsLangOpen(false);
                          }}
                          className={cn(
                            'w-full text-left px-4 py-2.5 text-sm font-sans transition-colors cursor-pointer',
                            locale === opt.value
                              ? 'text-[var(--color-accent-gold)] bg-[var(--color-accent-gold-light)]'
                              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold-light)]'
                          )}
                        >
                          {opt.nativeLabel}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={cn(
                  'w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors',
                  textColor,
                  'hover:bg-white/10'
                )}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  {theme === 'light' ? (
                    <motion.div
                      key="moon"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon size={18} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="sun"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun size={18} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu Overlay ─────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobile}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-[var(--color-bg-primary)] z-[70] lg:hidden overflow-y-auto"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-[var(--color-border-secondary)]">
                <span className="font-display text-xl text-[var(--color-text-primary)]">
                  {boutiqueName}
                </span>
                <button
                  onClick={toggleMobile}
                  className="w-9 h-9 flex items-center justify-center rounded-full text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] cursor-pointer transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Links */}
              <div className="p-5 space-y-1">
                {navLinks.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 + 0.1 }}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          'block py-3 px-4 rounded-[var(--radius-md)] text-base font-sans transition-colors',
                          isActive
                            ? 'text-[var(--color-accent-gold)] bg-[var(--color-accent-gold-light)] font-medium'
                            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Favorites in Mobile */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                >
                  <Link
                    href={`/${boutiqueSlug}/favorites`}
                    className="flex items-center justify-between py-3 px-4 rounded-[var(--radius-md)] text-base font-sans text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <Heart size={18} />
                      {t('nav.favorites')}
                    </span>
                    {favorites.length > 0 && (
                      <span className="w-5 h-5 bg-[var(--color-accent-gold)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {favorites.length}
                      </span>
                    )}
                  </Link>
                </motion.div>
              </div>

              {/* Language Selection (Mobile) */}
              <div className="p-5 border-t border-[var(--color-border-secondary)]">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] font-sans mb-3 px-4">
                  Language
                </p>
                <div className="space-y-1">
                  {localeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setLocale(opt.value);
                        setIsMobileOpen(false);
                        document.body.style.overflow = '';
                      }}
                      className={cn(
                        'w-full text-left py-2.5 px-4 rounded-[var(--radius-md)] text-sm font-sans cursor-pointer transition-colors',
                        locale === opt.value
                          ? 'text-[var(--color-accent-gold)] bg-[var(--color-accent-gold-light)] font-medium'
                          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]'
                      )}
                    >
                      {opt.nativeLabel}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
