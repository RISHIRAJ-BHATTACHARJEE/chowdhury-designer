export type AssetType = 'image' | 'video' | 'brand';
export type AssetStatus = 'public' | 'archive' | 'missing';

export interface AssetManifestItem {
  id: string;
  type: AssetType;
  group: string;
  priority: 'A' | 'B' | 'C';
  status: AssetStatus;
  originalFilename: string;
  originalPath: string | null;
  publicPath: string | null;
  posterPath: string | null;
  width: number | null;
  height: number | null;
  duration: number | null;
  alt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type ServiceSlug =
  | 'gypsum-ceiling'
  | 'residential-interior-design'
  | 'commercial-interior-design'
  | 'modular-kitchen'
  | 'custom-furniture'
  | 'renovation'
  | 'turnkey-interiors';

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  headline: string;
  bodyLead: string;
  overview: string;
  visualMode: 'media' | 'text-led';
  coverAssetId?: string;
  galleryAssetIds: string[];
  visualCaptionNote?: string;
  benefits: string[];
  scopeTopics: string[];
  faqs: FAQItem[];
  relatedSlugs: ServiceSlug[];
  seoTitle: string;
  seoDescription: string;
}

export type ProjectCategory =
  | 'Gypsum Ceiling'
  | 'Architectural Lighting'
  | 'Wall & Woodwork Details'
  | 'Installation / Transformations';

export interface ProjectMediaRef {
  assetId: string;
  caption: string;
  stage?: 'completed' | 'in-progress';
}

export interface ProjectCollection {
  slug: string;
  groupId: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  featuredOrder?: number;
  coverAssetId: string;
  summary: string;
  designNotes: string[];
  media: ProjectMediaRef[];
  relatedServiceSlugs: ServiceSlug[];
}

export interface EnquiryResponse {
  success: boolean;
  mode: 'demo' | 'live';
  requestId?: string;
  message: string;
  emailSent?: boolean;
}
