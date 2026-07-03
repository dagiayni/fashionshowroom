'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Grid3x3, List, X } from 'lucide-react';
import { demoProducts, demoCollections, demoCategories } from '@/data/mock';
import ProductCard from '@/components/showroom/ProductCard';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { useTranslation } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useParams } from 'next/navigation';

type SortOption = 'newest' | 'trending' | 'price_asc' | 'price_desc';

export default function ProductCatalogPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const t = useTranslation();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let products = [...demoProducts];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Category
    if (selectedCategory) {
      products = products.filter((p) => p.categoryId === selectedCategory);
    }

    // Collection
    if (selectedCollection) {
      products = products.filter((p) => p.collectionId === selectedCollection);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'trending':
        products.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
        break;
      case 'price_asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        products.sort((a, b) => b.price - a.price);
        break;
    }

    return products;
  }, [search, selectedCategory, selectedCollection, sortBy]);

  const activeFilters = [selectedCategory, selectedCollection].filter(Boolean).length;

  return (
    <div className="min-h-screen pt-24 pb-32 md:pb-16">
      <div className="luxury-container">
        {/* Page Header */}
        <AnimatedSection>
          <div className="text-center mb-10">
            <p className="text-overline mb-3">Discover</p>
            <h1 className="font-display text-[var(--text-h1)] text-[var(--color-text-primary)]">
              {t('nav.products')}
            </h1>
            <div className="luxury-divider luxury-divider-center" />
            <p className="text-editorial text-[var(--color-text-tertiary)] text-lg">
              Explore our curated collection of luxury fashion
            </p>
          </div>
        </AnimatedSection>

        {/* Search & Filter Bar */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder={t('filters.search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-sm font-sans bg-[var(--color-bg-secondary)] border border-[var(--color-border-secondary)] rounded-full text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Filter & View Controls */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  'flex items-center gap-2 px-5 py-3 rounded-full text-sm font-sans font-medium border transition-all cursor-pointer',
                  showFilters || activeFilters > 0
                    ? 'border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] bg-[var(--color-accent-gold-light)]'
                    : 'border-[var(--color-border-secondary)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-gold)]'
                )}
              >
                <SlidersHorizontal size={16} />
                <span>{t('filters.all')}</span>
                {activeFilters > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[var(--color-accent-gold)] text-white text-[10px] flex items-center justify-center font-bold">
                    {activeFilters}
                  </span>
                )}
              </button>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-4 py-3 rounded-full text-sm font-sans border border-[var(--color-border-secondary)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-accent-gold)] cursor-pointer"
              >
                <option value="newest">{t('filters.newest')}</option>
                <option value="trending">{t('filters.trending')}</option>
                <option value="price_asc">{t('filters.priceLowHigh')}</option>
                <option value="price_desc">{t('filters.priceHighLow')}</option>
              </select>

              {/* View Mode */}
              <div className="hidden md:flex border border-[var(--color-border-secondary)] rounded-full overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-3 transition-colors cursor-pointer',
                    viewMode === 'grid' ? 'bg-[var(--color-accent-gold-light)] text-[var(--color-accent-gold)]' : 'text-[var(--color-text-muted)]'
                  )}
                >
                  <Grid3x3 size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-3 transition-colors cursor-pointer',
                    viewMode === 'list' ? 'bg-[var(--color-accent-gold-light)] text-[var(--color-accent-gold)]' : 'text-[var(--color-text-muted)]'
                  )}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mb-8"
            >
              <div className="p-6 rounded-[var(--radius-lg)] bg-[var(--color-bg-secondary)] border border-[var(--color-border-secondary)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Categories */}
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] font-sans font-semibold mb-3">
                      {t('filters.category')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer',
                          !selectedCategory
                            ? 'bg-[var(--color-accent-gold)] text-white'
                            : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-gold-light)]'
                        )}
                      >
                        {t('filters.all')}
                      </button>
                      {demoCategories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                          className={cn(
                            'px-3 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer',
                            selectedCategory === cat.id
                              ? 'bg-[var(--color-accent-gold)] text-white'
                              : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-gold-light)]'
                          )}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Collections */}
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] font-sans font-semibold mb-3">
                      {t('filters.collection')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedCollection(null)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer',
                          !selectedCollection
                            ? 'bg-[var(--color-accent-gold)] text-white'
                            : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-gold-light)]'
                        )}
                      >
                        {t('filters.all')}
                      </button>
                      {demoCollections.map((col) => (
                        <button
                          key={col.id}
                          onClick={() => setSelectedCollection(selectedCollection === col.id ? null : col.id)}
                          className={cn(
                            'px-3 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer',
                            selectedCollection === col.id
                              ? 'bg-[var(--color-accent-gold)] text-white'
                              : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-gold-light)]'
                          )}
                        >
                          {col.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clear Filters */}
                {activeFilters > 0 && (
                  <button
                    onClick={() => {
                      setSelectedCategory(null);
                      setSelectedCollection(null);
                    }}
                    className="mt-4 text-xs font-sans text-[var(--color-accent-gold)] hover:underline cursor-pointer"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <p className="text-sm text-[var(--color-text-muted)] font-sans mb-6">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className={cn(
            'grid gap-4 md:gap-6',
            viewMode === 'grid'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              : 'grid-cols-1 md:grid-cols-2'
          )}>
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                boutiqueSlug={boutiqueSlug}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[var(--color-text-muted)] font-sans text-lg mb-2">{t('filters.noResults')}</p>
            <p className="text-[var(--color-text-muted)] font-sans text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
