'use client';

import type { Boutique, Product, Collection, StoryGroup, Outfit, Lookbook, MoodBoard, Branch } from '@/types';
import HeroSection from '@/components/showroom/HeroSection';
import FashionStories from '@/components/showroom/FashionStories';
import FeaturedCollections from '@/components/showroom/FeaturedCollections';
import FeaturedProducts from '@/components/showroom/FeaturedProducts';
import OutfitDisplay from '@/components/showroom/OutfitDisplay';
import LookbookPreview from '@/components/showroom/LookbookPreview';
import MoodBoardPreview from '@/components/showroom/MoodBoardPreview';
import BoutiqueInfo from '@/components/showroom/BoutiqueInfo';
import { useTranslation } from '@/lib/i18n';

interface ShowroomHomepageProps {
  boutiqueSlug: string;
  boutique: Boutique;
  collections: Collection[];
  featuredProducts: Product[];
  trendingProducts: Product[];
  storyGroups: StoryGroup[];
  outfits: Outfit[];
  lookbooks: Lookbook[];
  moodBoards: MoodBoard[];
  branches: Branch[];
  allProducts: Product[];
}

export default function ShowroomHomepage({
  boutiqueSlug,
  boutique,
  collections,
  featuredProducts,
  trendingProducts,
  storyGroups,
  outfits,
  lookbooks,
  moodBoards,
  branches,
  allProducts,
}: ShowroomHomepageProps) {
  const t = useTranslation();

  return (
    <div>
      {/* ── Hero Section ───────────────────────────────── */}
      <HeroSection
        title={boutique.branding?.heroTitle || boutique.name}
        subtitle={boutique.branding?.heroSubtitle || boutique.description}
        cta={boutique.branding?.heroCta || t('hero.explore')}
        ctaLink="/collections"
        image={boutique.branding?.heroImage || boutique.coverImage}
        boutiqueSlug={boutiqueSlug}
      />

      {/* ── Fashion Stories ────────────────────────────── */}
      <FashionStories
        storyGroups={storyGroups}
        sectionTitle={t('sections.fashionStories')}
        sectionSubtitle={t('sections.fashionStoriesSubtitle')}
      />

      {/* ── Featured Collections ───────────────────────── */}
      <FeaturedCollections
        collections={collections}
        boutiqueSlug={boutiqueSlug}
        sectionTitle={t('sections.featuredCollections')}
        sectionSubtitle={t('sections.featuredCollectionsSubtitle')}
      />

      {/* ── Featured Products ──────────────────────────── */}
      <FeaturedProducts
        products={featuredProducts}
        boutiqueSlug={boutiqueSlug}
        sectionTitle={t('sections.featuredProducts')}
        sectionSubtitle={t('sections.featuredProductsSubtitle')}
        overline="Curated"
      />

      {/* ── Trending Products ──────────────────────────── */}
      <FeaturedProducts
        products={trendingProducts.slice(0, 4)}
        boutiqueSlug={boutiqueSlug}
        sectionTitle={t('sections.trendingNow')}
        sectionSubtitle={t('sections.trendingNowSubtitle')}
        overline="Trending"
      />

      {/* ── Complete Outfits ───────────────────────────── */}
      <OutfitDisplay
        outfits={outfits}
        allProducts={allProducts}
        boutiqueSlug={boutiqueSlug}
        sectionTitle={t('sections.completeOutfits')}
        sectionSubtitle={t('sections.completeOutfitsSubtitle')}
      />

      {/* ── Lookbooks ──────────────────────────────────── */}
      <LookbookPreview
        lookbooks={lookbooks}
        boutiqueSlug={boutiqueSlug}
        sectionTitle={t('sections.lookbooks')}
        sectionSubtitle={t('sections.lookbooksSubtitle')}
      />

      {/* ── Mood Boards ────────────────────────────────── */}
      <MoodBoardPreview
        moodBoards={moodBoards}
        boutiqueSlug={boutiqueSlug}
        sectionTitle={t('sections.moodBoards')}
        sectionSubtitle={t('sections.moodBoardsSubtitle')}
      />

      {/* ── Boutique Info ──────────────────────────────── */}
      <BoutiqueInfo boutique={boutique} branches={branches} />
    </div>
  );
}
