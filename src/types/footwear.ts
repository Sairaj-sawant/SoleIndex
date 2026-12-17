export type BrandId =
  | 'nike'
  | 'adidas'
  | 'puma'
  | 'reebok'
  | 'skechers'
  | 'asics'
  | 'campus'
  | 'red-tape'
  | 'sparx'
  | 'woodland';

export type ShoeCategory = 'Running' | 'Training' | 'Casual' | 'Outdoor' | 'Comfort';

export type TargetSegment =
  | 'Performance Athletes'
  | 'Style-Conscious Youth'
  | 'Value Shoppers'
  | 'Comfort Seekers'
  | 'Outdoor & Adventure';

export type CushioningType =
  | 'Nitrogen / Carbon Foam'
  | 'Gel & Impact Foam'
  | 'Dual-Density Training'
  | 'Memory & Arch Comfort'
  | 'EVA Value Cushion'
  | 'Rugged Trail Lug';

export type BrandLayoutMode =
  | 'athlete-editorial'
  | 'studio-grid-360'
  | 'magazine-split'
  | 'functional-workout'
  | 'comfort-callout'
  | 'technical-gait'
  | 'value-slider'
  | 'sleek-lookbook'
  | 'value-catalog'
  | 'terrain-story';

export interface RetailerLink {
  name: string;
  url: string;
  isOfficialD2C: boolean;
}

export interface BrandProfile {
  id: BrandId;
  name: string;
  origin: string;
  founded: number;
  segment: TargetSegment;
  positioningTier: 'Premium Global' | 'Niche Performance' | 'Value & Indian Market';
  tagline: string;
  whoItsFor: string;
  audienceAge: string;
  designDirection: string;
  signatureInteractiveLabel: string;
  layoutMode: BrandLayoutMode;
  priceRangeInr: [number, number];
  primaryCategories: ShoeCategory[];
  flagshipTech: string;
  heroImage: string;
  heroImageAlt: string;
  brandStory: string;
  keyStrengths: string[];
  accentTone: string;
  surfaceTint: string;
  officialStoreUrl: string;
  partnerRetailers: RetailerLink[];
}

export interface ShoeSKU {
  id: string;
  brandId: BrandId;
  name: string;
  category: ShoeCategory;
  priceInr: number;
  mrpInr: number;
  cushioningType: CushioningType;
  cushioningName: string;
  weightGrams: number;
  heelDropMm: number;
  upperMaterial: string;
  outsoleTech: string;
  sizesUk: number[];
  colorway: string;
  colorSwatches: string[];
  image: string;
  imageAlt: string;
  summary: string;
  bestFor: string;
  valueScore: number;
  isTrending?: boolean;
  retailers: RetailerLink[];
}

export interface ArticleTableRow {
  cells: string[];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: {
    title: string;
    body: string;
  };
  table?: {
    caption: string;
    headers: string[];
    rows: ArticleTableRow[];
  };
}

export interface BlogArticle {
  id: string;
  title: string;
  subtitle: string;
  category: 'Running Science' | 'Strength & Training' | 'Comfort & Outdoor';
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  heroImage: string;
  heroImageAlt: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  relatedBrandIds: BrandId[];
  relatedShoeIds: string[];
}

export type QuickFilterEntry = 'By Sport' | 'By Budget' | 'By Comfort' | 'By Style';

export type AppView =
  | { page: 'home' }
  | { page: 'brands' }
  | { page: 'brand'; brandId: BrandId }
  | { page: 'categories'; initialCategory?: ShoeCategory; initialQuickFilter?: QuickFilterEntry }
  | { page: 'blog'; articleId?: string }
  | { page: 'compare' }
  | { page: 'not-found'; requestedPath?: string };
