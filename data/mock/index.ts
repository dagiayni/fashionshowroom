import type {
  Boutique,
  Product,
  Collection,
  Category,
  Outfit,
  Lookbook,
  StoryGroup,
  MoodBoard,
  Branch,
} from '@/types';

// ═══════════════════════════════════════════════════════════
// Demo Boutique — "Elegance Fashion"
// ═══════════════════════════════════════════════════════════

export const demoBoutique: Boutique = {
  id: 'b1',
  name: 'Elegance Fashion',
  slug: 'elegance-fashion',
  logo: '/images/logo.svg',
  coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80',
  description:
    'Where timeless elegance meets modern sophistication. We curate the finest fashion pieces that celebrate the art of dressing beautifully — from everyday essentials to statement pieces for life\'s most special moments.',
  tagline: 'Timeless Elegance, Modern Sophistication',
  phone: '+251911234567',
  telegram: '@elegancefashion',
  whatsapp: '+251911234567',
  email: 'hello@elegancefashion.com',
  address: 'Bole Road, Addis Ababa, Ethiopia',
  socialMedia: {
    instagram: 'https://instagram.com/elegancefashion',
    facebook: 'https://facebook.com/elegancefashion',
    tiktok: 'https://tiktok.com/@elegancefashion',
  },
  subscriptionPlan: 'premium',
  status: 'active',
  branding: {
    primaryColor: '#C8A97E',
    accentColor: '#2D5A3D',
    heroTitle: 'Summer Elegance',
    heroSubtitle: 'Discover our curated collection of luxurious summer essentials, designed for the modern woman who embraces both comfort and sophistication.',
    heroCta: 'Explore Collection',
    heroImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80',
  },
  createdAt: '2024-01-01T00:00:00Z',
};

// ── Categories ──────────────────────────────────────────────
export const demoCategories: Category[] = [
  { id: 'cat1', boutiqueId: 'b1', name: 'Women', slug: 'women', productCount: 24 },
  { id: 'cat2', boutiqueId: 'b1', name: 'Men', slug: 'men', productCount: 18 },
  { id: 'cat3', boutiqueId: 'b1', name: 'Traditional', slug: 'traditional', productCount: 12 },
  { id: 'cat4', boutiqueId: 'b1', name: 'Accessories', slug: 'accessories', productCount: 15 },
  { id: 'cat5', boutiqueId: 'b1', name: 'Formal', slug: 'formal', productCount: 10 },
];

// ── Collections ─────────────────────────────────────────────
export const demoCollections: Collection[] = [
  {
    id: 'col1',
    boutiqueId: 'b1',
    name: 'Summer Elegance',
    slug: 'summer-elegance',
    description: 'Light, breezy, and effortlessly chic — our Summer Elegance collection celebrates warm days with sophisticated style.',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    season: 'Summer',
    year: 2025,
    productCount: 12,
    featured: true,
  },
  {
    id: 'col2',
    boutiqueId: 'b1',
    name: 'Modern Addis',
    slug: 'modern-addis',
    description: 'A celebration of Ethiopian heritage reimagined through contemporary design — where tradition meets the avant-garde.',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    season: 'All Season',
    year: 2025,
    productCount: 8,
    featured: true,
  },
  {
    id: 'col3',
    boutiqueId: 'b1',
    name: 'Wedding Collection',
    slug: 'wedding-collection',
    description: 'Exquisite pieces for your most precious day — from bridal gowns to guest ensembles, each piece crafted with love.',
    coverImage: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=800&q=80',
    season: 'All Season',
    year: 2025,
    productCount: 10,
    featured: true,
  },
  {
    id: 'col4',
    boutiqueId: 'b1',
    name: 'Urban Formal',
    slug: 'urban-formal',
    description: 'Sharp, refined, and powerful — tailored pieces for professionals who command attention in the boardroom and beyond.',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    season: 'Fall',
    year: 2025,
    productCount: 14,
    featured: true,
  },
  {
    id: 'col5',
    boutiqueId: 'b1',
    name: 'Casual Luxe',
    slug: 'casual-luxe',
    description: 'Elevated everyday wear — where comfort meets luxury in pieces you\'ll reach for again and again.',
    coverImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    season: 'Spring',
    year: 2025,
    productCount: 16,
    featured: false,
  },
];

// ── Products ────────────────────────────────────────────────
export const demoProducts: Product[] = [
  {
    id: 'p1',
    boutiqueId: 'b1',
    categoryId: 'cat1',
    collectionId: 'col1',
    name: 'Silk Draped Evening Gown',
    slug: 'silk-draped-evening-gown',
    description: 'An exquisite silk evening gown featuring elegant draping and a subtle shimmer. Perfect for galas, formal dinners, and special celebrations.',
    price: 18500,
    currency: 'ETB',
    material: '100% Mulberry Silk',
    careInstructions: 'Dry clean only. Store on padded hanger.',
    images: [
      { id: 'pi1', url: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80', type: 'model', sortOrder: 1 },
      { id: 'pi2', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80', type: 'front', sortOrder: 2 },
      { id: 'pi3', url: 'https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=800&q=80', type: 'detail', sortOrder: 3 },
    ],
    sizes: [
      { id: 'ps1', size: 'XS', available: true },
      { id: 'ps2', size: 'S', available: true },
      { id: 'ps3', size: 'M', available: true },
      { id: 'ps4', size: 'L', available: true },
      { id: 'ps5', size: 'XL', available: false },
    ],
    colors: [
      { id: 'pc1', name: 'Champagne', code: '#F5E6CC' },
      { id: 'pc2', name: 'Midnight Black', code: '#1A1A1A' },
      { id: 'pc3', name: 'Bordeaux', code: '#6B2D3E' },
    ],
    featured: true,
    status: 'active',
    viewCount: 342,
    tags: ['evening', 'formal', 'silk', 'gown'],
    createdAt: '2025-05-15T10:00:00Z',
  },
  {
    id: 'p2',
    boutiqueId: 'b1',
    categoryId: 'cat1',
    collectionId: 'col1',
    name: 'Linen Palazzo Pants',
    slug: 'linen-palazzo-pants',
    description: 'Flowing linen palazzo pants with a high waist and wide leg. The epitome of summer sophistication.',
    price: 4200,
    currency: 'ETB',
    material: '100% European Linen',
    careInstructions: 'Machine wash cold. Hang dry. Iron while damp.',
    images: [
      { id: 'pi4', url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80', type: 'model', sortOrder: 1 },
      { id: 'pi5', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80', type: 'lifestyle', sortOrder: 2 },
    ],
    sizes: [
      { id: 'ps6', size: 'S', available: true },
      { id: 'ps7', size: 'M', available: true },
      { id: 'ps8', size: 'L', available: true },
      { id: 'ps9', size: 'XL', available: true },
    ],
    colors: [
      { id: 'pc4', name: 'Ivory', code: '#FFFFF0' },
      { id: 'pc5', name: 'Sand', code: '#C2B280' },
      { id: 'pc6', name: 'Olive', code: '#556B2F' },
    ],
    featured: true,
    status: 'active',
    viewCount: 256,
    tags: ['summer', 'linen', 'pants', 'casual'],
    createdAt: '2025-05-20T10:00:00Z',
  },
  {
    id: 'p3',
    boutiqueId: 'b1',
    categoryId: 'cat2',
    collectionId: 'col4',
    name: 'Tailored Wool Blazer',
    slug: 'tailored-wool-blazer',
    description: 'A masterfully tailored blazer in premium Italian wool. Features a modern slim fit with peak lapels.',
    price: 12800,
    currency: 'ETB',
    material: 'Italian Merino Wool',
    careInstructions: 'Dry clean only.',
    images: [
      { id: 'pi6', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', type: 'model', sortOrder: 1 },
      { id: 'pi7', url: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80', type: 'front', sortOrder: 2 },
    ],
    sizes: [
      { id: 'ps10', size: 'S', available: true },
      { id: 'ps11', size: 'M', available: true },
      { id: 'ps12', size: 'L', available: true },
      { id: 'ps13', size: 'XL', available: true },
      { id: 'ps14', size: 'XXL', available: true },
    ],
    colors: [
      { id: 'pc7', name: 'Charcoal', code: '#36454F' },
      { id: 'pc8', name: 'Navy', code: '#1B2A4A' },
      { id: 'pc9', name: 'Camel', code: '#C19A6B' },
    ],
    featured: true,
    status: 'active',
    viewCount: 489,
    tags: ['blazer', 'formal', 'wool', 'men'],
    createdAt: '2025-04-10T10:00:00Z',
  },
  {
    id: 'p4',
    boutiqueId: 'b1',
    categoryId: 'cat3',
    collectionId: 'col2',
    name: 'Modern Habesha Kemis',
    slug: 'modern-habesha-kemis',
    description: 'A contemporary interpretation of the traditional Habesha Kemis, featuring delicate hand-embroidered tibeb patterns on premium cotton.',
    price: 8900,
    currency: 'ETB',
    material: 'Hand-woven Ethiopian Cotton',
    careInstructions: 'Hand wash cold. Lay flat to dry.',
    images: [
      { id: 'pi8', url: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=800&q=80', type: 'model', sortOrder: 1 },
      { id: 'pi9', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80', type: 'detail', sortOrder: 2 },
    ],
    sizes: [
      { id: 'ps15', size: 'S', available: true },
      { id: 'ps16', size: 'M', available: true },
      { id: 'ps17', size: 'L', available: true },
    ],
    colors: [
      { id: 'pc10', name: 'Pure White', code: '#FFFFFF' },
      { id: 'pc11', name: 'Ivory', code: '#FFFFF0' },
    ],
    featured: true,
    status: 'active',
    viewCount: 567,
    tags: ['traditional', 'habesha', 'kemis', 'cultural'],
    createdAt: '2025-03-01T10:00:00Z',
  },
  {
    id: 'p5',
    boutiqueId: 'b1',
    categoryId: 'cat4',
    collectionId: 'col5',
    name: 'Leather Crossbody Bag',
    slug: 'leather-crossbody-bag',
    description: 'Handcrafted leather crossbody bag with gold-tone hardware. A versatile companion for day-to-night dressing.',
    price: 6500,
    currency: 'ETB',
    material: 'Full-grain Italian Leather',
    careInstructions: 'Wipe with damp cloth. Apply leather conditioner monthly.',
    images: [
      { id: 'pi10', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80', type: 'front', sortOrder: 1 },
      { id: 'pi11', url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80', type: 'lifestyle', sortOrder: 2 },
    ],
    sizes: [
      { id: 'ps18', size: 'One Size', available: true },
    ],
    colors: [
      { id: 'pc12', name: 'Cognac', code: '#9A4D2E' },
      { id: 'pc13', name: 'Black', code: '#1A1A1A' },
      { id: 'pc14', name: 'Tan', code: '#D2B48C' },
    ],
    featured: true,
    status: 'active',
    viewCount: 312,
    tags: ['bag', 'leather', 'accessories'],
    createdAt: '2025-06-01T10:00:00Z',
  },
  {
    id: 'p6',
    boutiqueId: 'b1',
    categoryId: 'cat1',
    collectionId: 'col3',
    name: 'Beaded Cocktail Dress',
    slug: 'beaded-cocktail-dress',
    description: 'A stunning cocktail dress adorned with hand-sewn crystal beading. Perfect for weddings and special celebrations.',
    price: 15200,
    currency: 'ETB',
    material: 'Silk Chiffon with Crystal Beading',
    images: [
      { id: 'pi12', url: 'https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=800&q=80', type: 'model', sortOrder: 1 },
    ],
    sizes: [
      { id: 'ps19', size: 'XS', available: true },
      { id: 'ps20', size: 'S', available: true },
      { id: 'ps21', size: 'M', available: true },
      { id: 'ps22', size: 'L', available: false },
    ],
    colors: [
      { id: 'pc15', name: 'Blush Pink', code: '#F4C2C2' },
      { id: 'pc16', name: 'Gold', code: '#D4AF37' },
    ],
    featured: false,
    status: 'active',
    viewCount: 198,
    tags: ['cocktail', 'dress', 'beaded', 'wedding'],
    createdAt: '2025-05-25T10:00:00Z',
  },
  {
    id: 'p7',
    boutiqueId: 'b1',
    categoryId: 'cat2',
    collectionId: 'col4',
    name: 'Premium Cotton Shirt',
    slug: 'premium-cotton-shirt',
    description: 'A perfectly fitted dress shirt in Egyptian cotton. Features mother-of-pearl buttons and French seams.',
    price: 3800,
    currency: 'ETB',
    material: 'Egyptian Cotton',
    images: [
      { id: 'pi13', url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80', type: 'model', sortOrder: 1 },
    ],
    sizes: [
      { id: 'ps23', size: 'S', available: true },
      { id: 'ps24', size: 'M', available: true },
      { id: 'ps25', size: 'L', available: true },
      { id: 'ps26', size: 'XL', available: true },
    ],
    colors: [
      { id: 'pc17', name: 'White', code: '#FFFFFF' },
      { id: 'pc18', name: 'Sky Blue', code: '#87CEEB' },
      { id: 'pc19', name: 'Pale Pink', code: '#FADADD' },
    ],
    featured: false,
    status: 'active',
    viewCount: 423,
    tags: ['shirt', 'cotton', 'formal', 'men'],
    createdAt: '2025-04-15T10:00:00Z',
  },
  {
    id: 'p8',
    boutiqueId: 'b1',
    categoryId: 'cat2',
    collectionId: 'col4',
    name: 'Slim Fit Dress Pants',
    slug: 'slim-fit-dress-pants',
    description: 'Impeccably tailored dress pants with a modern slim fit. Perfect for the contemporary professional.',
    price: 5600,
    currency: 'ETB',
    material: 'Wool Blend',
    images: [
      { id: 'pi14', url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80', type: 'model', sortOrder: 1 },
    ],
    sizes: [
      { id: 'ps27', size: 'S', available: true },
      { id: 'ps28', size: 'M', available: true },
      { id: 'ps29', size: 'L', available: true },
    ],
    colors: [
      { id: 'pc20', name: 'Charcoal', code: '#36454F' },
      { id: 'pc21', name: 'Black', code: '#1A1A1A' },
    ],
    featured: false,
    status: 'active',
    viewCount: 356,
    tags: ['pants', 'formal', 'men', 'slim'],
    createdAt: '2025-04-20T10:00:00Z',
  },
];

// ── Outfits ─────────────────────────────────────────────────
export const demoOutfits: Outfit[] = [
  {
    id: 'o1',
    boutiqueId: 'b1',
    name: 'The Power Executive',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    description: 'Command attention in the boardroom with this impeccably styled power look.',
    products: [
      { id: 'op1', productId: 'p3', label: 'Blazer' },
      { id: 'op2', productId: 'p7', label: 'Shirt' },
      { id: 'op3', productId: 'p8', label: 'Pants' },
      { id: 'op4', productId: 'p5', label: 'Bag' },
    ],
  },
  {
    id: 'o2',
    boutiqueId: 'b1',
    name: 'Summer Soirée',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    description: 'An effortlessly elegant look for warm summer evenings.',
    products: [
      { id: 'op5', productId: 'p1', label: 'Gown' },
      { id: 'op6', productId: 'p5', label: 'Bag' },
    ],
  },
  {
    id: 'o3',
    boutiqueId: 'b1',
    name: 'Cultural Chic',
    coverImage: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=800&q=80',
    description: 'Where Ethiopian heritage meets modern fashion sensibility.',
    products: [
      { id: 'op7', productId: 'p4', label: 'Habesha Kemis' },
      { id: 'op8', productId: 'p5', label: 'Bag' },
    ],
  },
];

// ── Lookbooks ───────────────────────────────────────────────
export const demoLookbooks: Lookbook[] = [
  {
    id: 'lb1',
    boutiqueId: 'b1',
    title: 'Summer Elegance',
    slug: 'summer-elegance',
    coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    description: 'A visual journey through our summer collection — effortless sophistication under the golden sun.',
    items: [
      { id: 'lbi1', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=80', caption: 'Golden hour elegance' },
      { id: 'lbi2', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80', caption: 'Modern simplicity' },
      { id: 'lbi3', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80', caption: 'City stroll' },
    ],
    season: 'Summer 2025',
  },
  {
    id: 'lb2',
    boutiqueId: 'b1',
    title: 'Modern Addis Style',
    slug: 'modern-addis-style',
    coverImage: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=800&q=80',
    description: 'Celebrating Ethiopian fashion heritage through a contemporary lens.',
    items: [
      { id: 'lbi4', image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=1200&q=80', caption: 'Cultural roots' },
      { id: 'lbi5', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80', caption: 'Modern interpretation' },
    ],
    season: 'All Season',
  },
  {
    id: 'lb3',
    boutiqueId: 'b1',
    title: 'Wedding Inspirations',
    slug: 'wedding-inspirations',
    coverImage: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=800&q=80',
    description: 'Dream wedding looks — from intimate ceremonies to grand celebrations.',
    items: [
      { id: 'lbi6', image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=1200&q=80', caption: 'Bridal beauty' },
      { id: 'lbi7', image: 'https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=1200&q=80', caption: 'Guest glam' },
    ],
    season: 'All Season',
  },
];

// ── Stories ──────────────────────────────────────────────────
export const demoStoryGroups: StoryGroup[] = [
  {
    id: 'sg1',
    title: 'New Arrivals',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200&q=80',
    stories: [
      { id: 's1', boutiqueId: 'b1', title: 'New Arrivals', thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200&q=80', mediaUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1080&q=80', mediaType: 'image', isActive: true },
      { id: 's2', boutiqueId: 'b1', title: 'New Arrivals', thumbnail: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=200&q=80', mediaUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1080&q=80', mediaType: 'image', isActive: true },
    ],
  },
  {
    id: 'sg2',
    title: 'Summer',
    thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=80',
    stories: [
      { id: 's3', boutiqueId: 'b1', title: 'Summer', thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=80', mediaUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1080&q=80', mediaType: 'image', isActive: true },
    ],
  },
  {
    id: 'sg3',
    title: 'Wedding',
    thumbnail: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=200&q=80',
    stories: [
      { id: 's4', boutiqueId: 'b1', title: 'Wedding', thumbnail: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=200&q=80', mediaUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=1080&q=80', mediaType: 'image', isActive: true },
    ],
  },
  {
    id: 'sg4',
    title: 'Trending',
    thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&q=80',
    stories: [
      { id: 's5', boutiqueId: 'b1', title: 'Trending', thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&q=80', mediaUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1080&q=80', mediaType: 'image', isActive: true },
    ],
  },
  {
    id: 'sg5',
    title: 'Traditional',
    thumbnail: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=200&q=80',
    stories: [
      { id: 's6', boutiqueId: 'b1', title: 'Traditional', thumbnail: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=200&q=80', mediaUrl: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=1080&q=80', mediaType: 'image', isActive: true },
    ],
  },
];

// ── Mood Boards ─────────────────────────────────────────────
export const demoMoodBoards: MoodBoard[] = [
  {
    id: 'mb1',
    boutiqueId: 'b1',
    title: 'Office Elegance',
    slug: 'office-elegance',
    description: 'Professional sophistication that inspires confidence.',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    items: [
      { id: 'mbi1', type: 'image', content: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', label: 'Power Suit' },
      { id: 'mbi2', type: 'color', content: '#36454F', label: 'Charcoal' },
      { id: 'mbi3', type: 'color', content: '#C19A6B', label: 'Camel' },
      { id: 'mbi4', type: 'image', content: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80', label: 'Classic Shirt' },
    ],
  },
  {
    id: 'mb2',
    boutiqueId: 'b1',
    title: 'Summer Inspiration',
    slug: 'summer-inspiration',
    description: 'Sun-kissed vibes and effortless style.',
    coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    items: [
      { id: 'mbi5', type: 'image', content: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80', label: 'Golden Hour' },
      { id: 'mbi6', type: 'color', content: '#F5E6CC', label: 'Champagne' },
      { id: 'mbi7', type: 'color', content: '#556B2F', label: 'Olive' },
      { id: 'mbi8', type: 'image', content: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', label: 'Breezy Linen' },
    ],
  },
  {
    id: 'mb3',
    boutiqueId: 'b1',
    title: 'Wedding Mood',
    slug: 'wedding-mood',
    description: 'Romantic elegance for your most special day.',
    coverImage: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=800&q=80',
    items: [
      { id: 'mbi9', type: 'image', content: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=600&q=80', label: 'Bridal' },
      { id: 'mbi10', type: 'color', content: '#F4C2C2', label: 'Blush' },
      { id: 'mbi11', type: 'color', content: '#D4AF37', label: 'Gold' },
      { id: 'mbi12', type: 'image', content: 'https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=600&q=80', label: 'Details' },
    ],
  },
];

// ── Branches ────────────────────────────────────────────────
export const demoBranches: Branch[] = [
  {
    id: 'br1',
    boutiqueId: 'b1',
    name: 'Bole Flagship Store',
    address: 'Bole Road, Atlas Building, 2nd Floor, Addis Ababa',
    phone: '+251911234567',
    latitude: 8.9806,
    longitude: 38.7578,
    hours: 'Mon-Sat: 9:00 AM – 8:00 PM',
    isMain: true,
  },
  {
    id: 'br2',
    boutiqueId: 'b1',
    name: 'CMC Branch',
    address: 'CMC Road, Behind St. Michael Church, Addis Ababa',
    phone: '+251911234568',
    latitude: 9.0200,
    longitude: 38.8100,
    hours: 'Mon-Sat: 9:30 AM – 7:30 PM',
    isMain: false,
  },
];

// ── Helpers ─────────────────────────────────────────────────
export function getProductById(id: string): Product | undefined {
  return demoProducts.find((p) => p.id === id);
}

export function getCollectionById(id: string): Collection | undefined {
  return demoCollections.find((c) => c.id === id);
}

export function getFeaturedProducts(): Product[] {
  return demoProducts.filter((p) => p.featured);
}

export function getTrendingProducts(): Product[] {
  return [...demoProducts].sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0)).slice(0, 6);
}

export function getProductsByCollection(collectionId: string): Product[] {
  return demoProducts.filter((p) => p.collectionId === collectionId);
}

export function getCollectionName(collectionId?: string): string {
  if (!collectionId) return '';
  const collection = demoCollections.find((c) => c.id === collectionId);
  return collection?.name || '';
}
