'use client';

import { motion } from 'framer-motion';
import type { StoryGroup } from '@/types';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface FashionStoriesProps {
  storyGroups: StoryGroup[];
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function FashionStories({
  storyGroups,
  sectionTitle = 'Fashion Stories',
  sectionSubtitle = 'Curated moments of style and elegance',
}: FashionStoriesProps) {
  const [activeGroup, setActiveGroup] = useState<StoryGroup | null>(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const openStory = (group: StoryGroup) => {
    setActiveGroup(group);
    setActiveStoryIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeStory = () => {
    setActiveGroup(null);
    setActiveStoryIndex(0);
    document.body.style.overflow = '';
  };

  const nextStory = () => {
    if (!activeGroup) return;
    if (activeStoryIndex < activeGroup.stories.length - 1) {
      setActiveStoryIndex((i) => i + 1);
    } else {
      closeStory();
    }
  };

  const prevStory = () => {
    if (activeStoryIndex > 0) {
      setActiveStoryIndex((i) => i - 1);
    }
  };

  return (
    <>
      <section className="section-luxury">
        <div className="luxury-container">
          {/* Section Header */}
          <AnimatedSection>
            <div className="section-header">
              <p className="text-overline mb-3">{sectionTitle}</p>
              <h2>{sectionTitle}</h2>
              <div className="luxury-divider luxury-divider-center" />
              <p>{sectionSubtitle}</p>
            </div>
          </AnimatedSection>

          {/* Stories Scroll */}
          <div className="flex gap-5 md:gap-6 overflow-x-auto no-scrollbar pb-4 px-1">
            {storyGroups.map((group, index) => (
              <motion.button
                key={group.id}
                className="flex-shrink-0 flex flex-col items-center gap-2.5 cursor-pointer group"
                onClick={() => openStory(group)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Story Ring */}
                <div className="relative w-[72px] h-[72px] md:w-[84px] md:h-[84px] rounded-full p-[3px] bg-gradient-to-tr from-[var(--color-accent-gold)] via-[var(--color-accent-rose)] to-[var(--color-accent-gold)] group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full rounded-full p-[2px] bg-[var(--color-bg-primary)]">
                    <img
                      src={group.thumbnail}
                      alt={group.title}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                {/* Story Label */}
                <span className="text-xs font-sans text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent-gold)] transition-colors truncate max-w-[80px]">
                  {group.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Story Viewer */}
      {activeGroup && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Progress Bar */}
          <div className="absolute top-4 left-4 right-4 z-10 flex gap-1">
            {activeGroup.stories.map((_, i) => (
              <div key={i} className="flex-1 h-[2px] bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: i < activeStoryIndex ? '100%' : '0%' }}
                  animate={{
                    width: i < activeStoryIndex ? '100%' : i === activeStoryIndex ? '100%' : '0%',
                  }}
                  transition={
                    i === activeStoryIndex
                      ? { duration: 5, ease: 'linear' }
                      : { duration: 0 }
                  }
                  onAnimationComplete={() => {
                    if (i === activeStoryIndex) nextStory();
                  }}
                />
              </div>
            ))}
          </div>

          {/* Story Header */}
          <div className="absolute top-8 left-4 z-10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/30">
              <img
                src={activeGroup.thumbnail}
                alt={activeGroup.title}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-white text-sm font-medium">{activeGroup.title}</span>
          </div>

          {/* Close Button */}
          <button
            onClick={closeStory}
            className="absolute top-8 right-4 z-10 w-8 h-8 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X size={24} />
          </button>

          {/* Story Content */}
          <motion.img
            key={activeGroup.stories[activeStoryIndex]?.id}
            src={activeGroup.stories[activeStoryIndex]?.mediaUrl}
            alt={activeGroup.title}
            className="w-full h-full object-contain md:object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Navigation Areas */}
          <button
            onClick={prevStory}
            className="absolute left-0 top-0 bottom-0 w-1/3 z-10 cursor-pointer"
            aria-label="Previous story"
          />
          <button
            onClick={nextStory}
            className="absolute right-0 top-0 bottom-0 w-1/3 z-10 cursor-pointer"
            aria-label="Next story"
          />

          {/* Desktop Navigation Arrows */}
          {activeStoryIndex > 0 && (
            <button
              onClick={prevStory}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer hidden md:flex"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {activeStoryIndex < activeGroup.stories.length - 1 && (
            <button
              onClick={nextStory}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer hidden md:flex"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </motion.div>
      )}
    </>
  );
}
