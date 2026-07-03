'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { MoodBoard } from '@/types';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface MoodBoardPreviewProps {
  moodBoards: MoodBoard[];
  boutiqueSlug: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function MoodBoardPreview({
  moodBoards,
  boutiqueSlug,
  sectionTitle = 'Inspiration',
  sectionSubtitle = 'Visual stories that inspire your style',
}: MoodBoardPreviewProps) {
  return (
    <section className="section-luxury">
      <div className="luxury-container">
        {/* Section Header */}
        <AnimatedSection>
          <div className="section-header">
            <p className="text-overline mb-3">Mood Boards</p>
            <h2>{sectionTitle}</h2>
            <div className="luxury-divider luxury-divider-center" />
            <p>{sectionSubtitle}</p>
          </div>
        </AnimatedSection>

        {/* Mood Board Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {moodBoards.slice(0, 3).map((board, index) => (
            <motion.div
              key={board.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={`/${boutiqueSlug}/mood-boards/${board.slug}`}
                className="group block"
              >
                <div className="luxury-card overflow-hidden p-4 md:p-5">
                  {/* Mini Collage Grid */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {board.items.map((item, i) => (
                      <div
                        key={item.id}
                        className={`overflow-hidden rounded-[var(--radius-sm)] ${
                          i === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
                        }`}
                      >
                        {item.type === 'image' ? (
                          <img
                            src={item.content}
                            alt={item.label || ''}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : item.type === 'color' ? (
                          <div
                            className="w-full h-full flex items-end p-2"
                            style={{ backgroundColor: item.content }}
                          >
                            <span className="text-[8px] tracking-wider uppercase font-sans text-white/80 drop-shadow">
                              {item.label}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {/* Board Info */}
                  <div>
                    <h3 className="font-display text-lg text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-gold)] transition-colors">
                      {board.title}
                    </h3>
                    <p className="text-editorial text-sm text-[var(--color-text-tertiary)] mt-1">
                      {board.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
