import type { Metadata } from 'next';
import ShowroomHomepage from './ShowroomHomepage';
import {
  demoBoutique,
  demoCollections,
  demoProducts,
  demoStoryGroups,
  demoOutfits,
  demoLookbooks,
  demoMoodBoards,
  demoBranches,
  getFeaturedProducts,
  getTrendingProducts,
} from '@/data/mock';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ boutique: string }>;
}): Promise<Metadata> {
  const { boutique: slug } = await params;
  const boutique = demoBoutique;

  return {
    title: `${boutique.name} — Luxury Fashion Showroom`,
    description: boutique.description,
    openGraph: {
      title: `${boutique.name} — Luxury Fashion Showroom`,
      description: boutique.description,
      images: boutique.branding?.heroImage
        ? [{ url: boutique.branding.heroImage, width: 1920, height: 1080 }]
        : [],
    },
  };
}

export default async function BoutiqueHomePage({
  params,
}: {
  params: Promise<{ boutique: string }>;
}) {
  const { boutique: slug } = await params;

  // In production, all this data would come from API calls
  const boutique = demoBoutique;
  const collections = demoCollections;
  const featuredProducts = getFeaturedProducts();
  const trendingProducts = getTrendingProducts();
  const storyGroups = demoStoryGroups;
  const outfits = demoOutfits;
  const lookbooks = demoLookbooks;
  const moodBoards = demoMoodBoards;
  const branches = demoBranches;
  const allProducts = demoProducts;

  return (
    <ShowroomHomepage
      boutiqueSlug={slug}
      boutique={boutique}
      collections={collections}
      featuredProducts={featuredProducts}
      trendingProducts={trendingProducts}
      storyGroups={storyGroups}
      outfits={outfits}
      lookbooks={lookbooks}
      moodBoards={moodBoards}
      branches={branches}
      allProducts={allProducts}
    />
  );
}
