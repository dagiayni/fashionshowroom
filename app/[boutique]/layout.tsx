import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactBar from '@/components/showroom/ContactBar';
import { demoBoutique } from '@/data/mock';

// In production, this would fetch boutique data based on the slug
export async function generateMetadata({
  params,
}: {
  params: Promise<{ boutique: string }>;
}): Promise<Metadata> {
  const { boutique: slug } = await params;
  // For now, use demo data
  const boutique = demoBoutique;

  return {
    title: {
      default: `${boutique.name} — Fashion Showroom`,
      template: `%s | ${boutique.name}`,
    },
    description: boutique.description,
    openGraph: {
      type: 'website',
      title: `${boutique.name} — Fashion Showroom`,
      description: boutique.description,
      images: boutique.coverImage ? [{ url: boutique.coverImage }] : [],
    },
  };
}

export default async function BoutiqueLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ boutique: string }>;
}) {
  const { boutique: slug } = await params;
  // In production, fetch boutique by slug
  const boutique = demoBoutique;

  return (
    <>
      <Navbar
        boutiqueSlug={slug}
        boutiqueName={boutique.name}
      />
      <main className="flex-1">{children}</main>
      <Footer boutique={boutique} boutiqueSlug={slug} />
      <ContactBar boutique={boutique} />
    </>
  );
}
