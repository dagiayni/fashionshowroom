// ═══════════════════════════════════════════════════════════
// Luxury Fashion Showroom — Type Definitions
// ═══════════════════════════════════════════════════════════

// ── Boutique ──────────────────────────────────────────────
export interface Boutique {
  id: string;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  description: string;
  tagline?: string;
  phone: string;
  telegram?: string;
  whatsapp?: string;
  email: string;
  address: string;
  socialMedia?: SocialMedia;
  subscriptionPlan: SubscriptionPlan;
  status: 'active' | 'inactive' | 'suspended';
  branding?: BoutiqueBranding;
  createdAt: string;
}

export interface BoutiqueBranding {
  primaryColor?: string;
  accentColor?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroCta?: string;
  heroImage?: string;
}

export interface SocialMedia {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  youtube?: string;
  pinterest?: string;
}

// ── Product ───────────────────────────────────────────────
export interface Product {
  id: string;
  boutiqueId: string;
  categoryId: string;
  collectionId?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency?: string;
  material?: string;
  careInstructions?: string;
  images: ProductImage[];
  sizes: ProductSize[];
  colors: ProductColor[];
  featured: boolean;
  status: 'active' | 'draft' | 'archived';
  viewCount?: number;
  tags?: string[];
  styleWith?: string[]; // product IDs
  similarProducts?: string[]; // product IDs
  createdAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  type?: 'model' | 'front' | 'back' | 'side' | 'detail' | 'lifestyle' | 'video';
  sortOrder: number;
}

export interface ProductSize {
  id: string;
  size: string;
  available: boolean;
}

export interface ProductColor {
  id: string;
  name: string;
  code: string;
  image?: string;
}

// ── Category ──────────────────────────────────────────────
export interface Category {
  id: string;
  boutiqueId: string;
  name: string;
  slug: string;
  image?: string;
  productCount?: number;
}

// ── Collection ────────────────────────────────────────────
export interface Collection {
  id: string;
  boutiqueId: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  season?: string;
  year?: number;
  productCount?: number;
  featured?: boolean;
}

// ── Outfit ────────────────────────────────────────────────
export interface Outfit {
  id: string;
  boutiqueId: string;
  name: string;
  coverImage: string;
  description?: string;
  products: OutfitProduct[];
}

export interface OutfitProduct {
  id: string;
  productId: string;
  product?: Product;
  label?: string; // e.g., "Blazer", "Shirt", "Pants"
}

// ── Lookbook ──────────────────────────────────────────────
export interface Lookbook {
  id: string;
  boutiqueId: string;
  title: string;
  slug: string;
  coverImage: string;
  description: string;
  items: LookbookItem[];
  season?: string;
  publishedAt?: string;
}

export interface LookbookItem {
  id: string;
  image: string;
  caption?: string;
  taggedProducts?: string[]; // product IDs
}

// ── Story ─────────────────────────────────────────────────
export interface Story {
  id: string;
  boutiqueId: string;
  title: string;
  thumbnail: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  expiresAt?: string;
  viewCount?: number;
  isActive: boolean;
}

export interface StoryGroup {
  id: string;
  title: string;
  thumbnail: string;
  stories: Story[];
}

// ── Mood Board ────────────────────────────────────────────
export interface MoodBoard {
  id: string;
  boutiqueId: string;
  title: string;
  slug?: string;
  description: string;
  coverImage: string;
  items: MoodBoardItem[];
}

export interface MoodBoardItem {
  id: string;
  type: 'image' | 'product' | 'color' | 'text';
  content: string; // URL for image, product ID for product, hex for color, text for text
  label?: string;
  width?: number;
  height?: number;
}

// ── Branch ────────────────────────────────────────────────
export interface Branch {
  id: string;
  boutiqueId: string;
  name: string;
  address: string;
  phone: string;
  latitude?: number;
  longitude?: number;
  hours?: string;
  isMain?: boolean;
}

// ── Inquiry ───────────────────────────────────────────────
export interface Inquiry {
  id: string;
  boutiqueId: string;
  productId?: string;
  customerName: string;
  phone: string;
  email?: string;
  message: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

// ── Analytics ─────────────────────────────────────────────
export interface AnalyticsEvent {
  id: string;
  boutiqueId: string;
  eventType: 'product_view' | 'collection_view' | 'story_view' | 'lookbook_view' | 'outfit_view' | 'favorite' | 'inquiry' | 'contact_click';
  referenceId: string;
  createdAt: string;
}

// ── Subscription ──────────────────────────────────────────
export type SubscriptionPlan = 'starter' | 'professional' | 'premium';

export interface SubscriptionDetails {
  plan: SubscriptionPlan;
  name: string;
  maxProducts: number;
  maxBranches: number;
  features: string[];
  price: number;
  currency: string;
}

// ── User & Auth ───────────────────────────────────────────
export interface User {
  id: string;
  boutiqueId?: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type UserRole = 'super_admin' | 'boutique_owner' | 'manager' | 'staff';

// ── Homepage Content ──────────────────────────────────────
export interface HomepageContent {
  hero: HeroContent;
  featuredCollections: string[]; // collection IDs
  featuredProducts: string[]; // product IDs
  promotionalBanners?: PromotionalBanner[];
}

export interface HeroContent {
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  image: string;
  overlayOpacity?: number;
}

export interface PromotionalBanner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  active: boolean;
}

// ── i18n ──────────────────────────────────────────────────
export type Locale = 'en' | 'am' | 'om';

// ── View Modes ────────────────────────────────────────────
export type ViewMode = 'grid' | 'masonry' | 'list';
export type SortOption = 'newest' | 'trending' | 'most_viewed' | 'price_asc' | 'price_desc';

// ── Theme ─────────────────────────────────────────────────
export type Theme = 'light' | 'dark';
