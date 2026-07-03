'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Phone, Send, MessageCircle, MapPin, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { demoProducts, demoBoutique, getCollectionName } from '@/data/mock';
import { formatPrice, cn } from '@/lib/utils';
import { useFavoritesStore } from '@/lib/store';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ProductCard from '@/components/showroom/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const boutiqueSlug = params.boutique as string;
  const slug = params.slug as string;

  const product = demoProducts.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const { toggleFavorite, isFavorite } = useFavoritesStore();

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-[var(--color-text-primary)] mb-4">Product Not Found</h1>
          <Link href={`/${boutiqueSlug}/products`} className="text-[var(--color-accent-gold)] font-sans text-sm hover:underline">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const favorited = isFavorite(product.id);
  const collectionName = getCollectionName(product.collectionId);
  const similarProducts = demoProducts.filter((p) => p.id !== product.id && p.categoryId === product.categoryId).slice(0, 4);
  const styleWithProducts = demoProducts.filter((p) => product.styleWith?.includes(p.id) || (p.id !== product.id && p.categoryId !== product.categoryId)).slice(0, 4);

  const boutique = demoBoutique;

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-16">
      <div className="luxury-container">
        {/* Breadcrumb */}
        <AnimatedSection>
          <nav className="flex items-center gap-2 text-xs font-sans text-[var(--color-text-muted)] py-4 mb-4">
            <Link href={`/${boutiqueSlug}`} className="hover:text-[var(--color-accent-gold)] transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/${boutiqueSlug}/products`} className="hover:text-[var(--color-accent-gold)] transition-colors">Products</Link>
            <span>/</span>
            <span className="text-[var(--color-text-secondary)]">{product.name}</span>
          </nav>
        </AnimatedSection>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <AnimatedSection direction="left">
            <div>
              {/* Main Image */}
              <div
                className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-bg-tertiary)] mb-4 cursor-zoom-in"
                onClick={() => setIsZoomed(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]?.url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>

                {/* Zoom Icon */}
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[var(--color-text-secondary)]">
                  <ZoomIn size={18} />
                </div>

                {/* Navigation */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); setActiveImage((i) => (i === 0 ? product.images.length - 1 : i - 1)); }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[var(--color-text-primary)] hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setActiveImage((i) => (i === product.images.length - 1 ? 0 : i + 1)); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[var(--color-text-primary)] hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {product.featured && <Badge variant="gold">Featured</Badge>}
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {product.images.map((img, i) => (
                    <button
                      key={img.id}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        'flex-shrink-0 w-16 h-20 md:w-20 md:h-24 rounded-[var(--radius-sm)] overflow-hidden border-2 transition-all cursor-pointer',
                        activeImage === i
                          ? 'border-[var(--color-accent-gold)]'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      )}
                    >
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Product Info */}
          <AnimatedSection direction="right">
            <div className="lg:sticky lg:top-28">
              {/* Collection */}
              {collectionName && (
                <p className="text-overline mb-2">{collectionName}</p>
              )}

              {/* Name */}
              <h1 className="font-display text-3xl md:text-4xl text-[var(--color-text-primary)] mb-3">
                {product.name}
              </h1>

              {/* Price */}
              <p className="font-sans text-2xl font-medium text-[var(--color-text-primary)] mb-6">
                {formatPrice(product.price, product.currency)}
              </p>

              <div className="luxury-divider" />

              {/* Description */}
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Sizes */}
              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <p className="text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)] font-sans font-semibold mb-3">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.size)}
                        disabled={!size.available}
                        className={cn(
                          'min-w-[44px] h-11 px-3 rounded-[var(--radius-md)] text-sm font-sans font-medium border transition-all cursor-pointer',
                          !size.available
                            ? 'border-[var(--color-border-secondary)] text-[var(--color-text-muted)] opacity-40 cursor-not-allowed line-through'
                            : selectedSize === size.size
                            ? 'border-[var(--color-accent-gold)] bg-[var(--color-accent-gold)] text-white'
                            : 'border-[var(--color-border-primary)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-gold)]'
                        )}
                      >
                        {size.size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Colors */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <p className="text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)] font-sans font-semibold mb-3">
                    Color {selectedColor && <span className="normal-case tracking-normal text-[var(--color-text-secondary)]">— {selectedColor}</span>}
                  </p>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.name)}
                        className={cn(
                          'w-9 h-9 rounded-full border-2 transition-all cursor-pointer',
                          selectedColor === color.name
                            ? 'border-[var(--color-accent-gold)] scale-110 shadow-md'
                            : 'border-[var(--color-border-primary)] hover:scale-105'
                        )}
                        style={{ backgroundColor: color.code }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Material & Care */}
              {(product.material || product.careInstructions) && (
                <div className="mb-6 p-4 rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)]">
                  {product.material && (
                    <div className="mb-2">
                      <span className="text-xs tracking-[0.1em] uppercase text-[var(--color-text-muted)] font-sans">Material:</span>
                      <span className="ml-2 text-sm text-[var(--color-text-secondary)] font-sans">{product.material}</span>
                    </div>
                  )}
                  {product.careInstructions && (
                    <div>
                      <span className="text-xs tracking-[0.1em] uppercase text-[var(--color-text-muted)] font-sans">Care:</span>
                      <span className="ml-2 text-sm text-[var(--color-text-secondary)] font-sans">{product.careInstructions}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mb-6">
                <motion.button
                  onClick={() => toggleFavorite(product.id)}
                  className={cn(
                    'w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-sans font-medium tracking-[0.08em] uppercase transition-all cursor-pointer',
                    favorited
                      ? 'bg-[var(--color-accent-gold)] text-white'
                      : 'border-[1.5px] border-[var(--color-border-primary)] text-[var(--color-text-primary)] hover:border-[var(--color-accent-gold)]'
                  )}
                  whileTap={{ scale: 0.97 }}
                >
                  <Heart size={18} className={favorited ? 'fill-white' : ''} />
                  {favorited ? 'Saved to Favorites' : 'Save to Favorites'}
                </motion.button>
              </div>

              {/* Contact Actions */}
              <div className="grid grid-cols-2 gap-3">
                {boutique.phone && (
                  <a href={`tel:${boutique.phone}`}>
                    <Button variant="outline" size="sm" icon={<Phone size={15} />} fullWidth>Call</Button>
                  </a>
                )}
                {boutique.telegram && (
                  <a href={`https://t.me/${boutique.telegram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" icon={<Send size={15} />} fullWidth>Telegram</Button>
                  </a>
                )}
                {boutique.whatsapp && (
                  <a href={`https://wa.me/${boutique.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" icon={<MessageCircle size={15} />} fullWidth>WhatsApp</Button>
                  </a>
                )}
                <Link href={`/${boutiqueSlug}/contact`}>
                  <Button variant="outline" size="sm" icon={<MapPin size={15} />} fullWidth>Visit</Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Style With */}
        {styleWithProducts.length > 0 && (
          <section className="mt-20">
            <AnimatedSection>
              <div className="section-header">
                <p className="text-overline mb-3">Complete the Look</p>
                <h2>Style With</h2>
                <div className="luxury-divider luxury-divider-center" />
              </div>
            </AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {styleWithProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} boutiqueSlug={boutiqueSlug} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <section className="mt-20">
            <AnimatedSection>
              <div className="section-header">
                <p className="text-overline mb-3">Discover More</p>
                <h2>You May Also Like</h2>
                <div className="luxury-divider luxury-divider-center" />
              </div>
            </AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {similarProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} boutiqueSlug={boutiqueSlug} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Zoom Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
          >
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 cursor-pointer"
            >
              <X size={24} />
            </button>
            <motion.img
              src={product.images[activeImage]?.url}
              alt={product.name}
              className="max-w-[90vw] max-h-[90vh] object-contain"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
