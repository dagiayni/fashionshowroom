import { redirect } from 'next/navigation';

/**
 * Platform landing page.
 * For now, redirects to the demo boutique showroom.
 * In production, this would be the platform marketing page.
 */
export default function HomePage() {
  redirect('/elegance-fashion');
}
