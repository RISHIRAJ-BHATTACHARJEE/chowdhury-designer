import type { ProjectCategory, ProjectCollection } from '@/types';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Gypsum Ceiling',
  'Architectural Lighting',
  'Wall & Woodwork Details',
  'Installation / Transformations',
];

export const PROJECTS: ProjectCollection[] = [
  {
    slug: 'rounded-teal-accent-ceiling',
    groupId: 'P02',
    title: 'Rounded Ceiling with Teal Accents',
    category: 'Gypsum Ceiling',
    featured: true,
    featuredOrder: 1,
    coverAssetId: 'B02-001',
    summary:
      'A double-tier rounded gypsum ceiling paired with warm recessed cove lighting, perimeter downlights and a teal accent wall.',
    designNotes: [
      'Softly curved inner and outer ceiling trays eliminate harsh corners.',
      'Warm perimeter cove glow balances cool overhead downlights.',
      'Central fan placement integrated cleanly within the inner tray.',
    ],
    media: [
      { assetId: 'B02-001', caption: 'Full view of double-tier rounded ceiling and teal wall', stage: 'completed' },
      { assetId: 'B03-013', caption: 'Video walkthrough of the rounded cove-lit ceiling', stage: 'completed' },
      { assetId: 'B01-003', caption: 'Alternate angle showing ceiling layers and fan mount', stage: 'completed' },
      { assetId: 'B01-004', caption: 'Close-up of curved gypsum cove junction', stage: 'completed' },
      { assetId: 'B01-005', caption: 'Wider room perspective with teal wall contrast', stage: 'completed' },
      { assetId: 'B02-002', caption: 'Central illuminated tray and perimeter glow', stage: 'completed' },
      { assetId: 'B02-003', caption: 'Architectural detail of the warm-lit corner curve', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'residential-interior-design'],
  },
  {
    slug: 'illuminated-feature-wall',
    groupId: 'P09',
    title: 'Illuminated Feature Wall & Wood Slats',
    category: 'Wall & Woodwork Details',
    featured: true,
    featuredOrder: 2,
    coverAssetId: 'B02-009',
    summary:
      'Vertical wood-slat panelling framing a black-and-gold marble-effect backdrop with integrated warm perimeter LED lighting.',
    designNotes: [
      'Consistent vertical slat spacing adds architectural rhythm and depth.',
      'Concealed warm LED strips highlight the marble-effect texture.',
      'Paired with indoor foliage and warm wood cabinetry tones.',
    ],
    media: [
      { assetId: 'B02-009', caption: 'Angled view of illuminated feature wall and greenery', stage: 'completed' },
      { assetId: 'B03-018', caption: 'Video detail of wood slats and warm perimeter light', stage: 'completed' },
      { assetId: 'B01-017', caption: 'Close-up of wood slats over black-and-gold panel', stage: 'completed' },
      { assetId: 'B02-010', caption: 'Wood slat panelling with integrated LED and foliage', stage: 'completed' },
      { assetId: 'B03-015', caption: 'Extended decorative wall panelling showcase', stage: 'completed' },
    ],
    relatedServiceSlugs: ['custom-furniture', 'residential-interior-design'],
  },
  {
    slug: 'double-layer-rounded-ceiling',
    groupId: 'P10',
    title: 'Double-Layer Rounded Ceiling',
    category: 'Architectural Lighting',
    featured: true,
    featuredOrder: 3,
    coverAssetId: 'B02-011',
    summary:
      'Smoothly radiused double-layer gypsum ceiling with continuous warm cove illumination and recessed downlights.',
    designNotes: [
      'Two stepped rounded tiers create depth without visual clutter.',
      'Continuous concealed LED strip washes the ceiling recess evenly.',
    ],
    media: [
      { assetId: 'B02-011', caption: 'Close-up of double-layer rounded cove lighting', stage: 'completed' },
      { assetId: 'B03-003', caption: 'Video pan across the double-layer warm-lit ceiling', stage: 'completed' },
      { assetId: 'B03-004', caption: 'Detail loop of curved ceiling edges and light', stage: 'completed' },
      { assetId: 'B01-018', caption: 'Wide view of the double-layer rounded ceiling', stage: 'completed' },
      { assetId: 'B01-019', caption: 'Corner curve and recessed downlight alignment', stage: 'completed' },
      { assetId: 'B01-020', caption: 'Symmetrical ceiling view with four downlights (site finishing in progress)', stage: 'in-progress' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'turnkey-interiors'],
  },
  {
    slug: 'curved-profile-lighting',
    groupId: 'P14',
    title: 'Curved Linear Profile Lighting',
    category: 'Architectural Lighting',
    featured: true,
    featuredOrder: 4,
    coverAssetId: 'B03-010',
    summary:
      'Clean curved LED profile lighting channels recessed flush into a minimalist gypsum ceiling plane.',
    designNotes: [
      'Flush-mounted linear profiles trace a sweeping curve across the ceiling.',
      'Delivers crisp, modern ambient illumination.',
    ],
    media: [
      { assetId: 'B03-010', caption: 'Curved linear LED profile lighting showcase', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'commercial-interior-design'],
  },
  {
    slug: 'wood-accent-ceiling',
    groupId: 'P16',
    title: 'Wood-Accent Recessed Ceiling',
    category: 'Wall & Woodwork Details',
    featured: true,
    featuredOrder: 5,
    coverAssetId: 'B03-016',
    summary:
      'Contemporary false ceiling combining crisp white gypsum planes with dark wood-textured recesses and warm lighting.',
    designNotes: [
      'Dark wood-tone inlays contrast against light ceiling surfaces.',
      'Warm recessed lighting softens the geometric transitions.',
    ],
    media: [
      { assetId: 'B03-016', caption: 'Modern ceiling with dark wood accents and warm lighting', stage: 'completed' },
    ],
    relatedServiceSlugs: ['custom-furniture', 'gypsum-ceiling'],
  },
  {
    slug: 'circular-blue-ceiling',
    groupId: 'P18',
    title: 'Circular Decorative Ceiling',
    category: 'Installation / Transformations',
    featured: true,
    featuredOrder: 6,
    coverAssetId: 'B03-019',
    summary:
      'Circular multi-tier decorative ceiling with central chandelier and blue-lit perimeter cove, documented from framing to finish.',
    designNotes: [
      'Concentric circular tiers draw focus to the central chandelier.',
      'Documented transformation from raw site construction to finished ceiling.',
    ],
    media: [
      { assetId: 'B03-020', caption: 'Construction-to-finish transformation sequence', stage: 'in-progress' },
      { assetId: 'B03-019', caption: 'Completed circular blue-lit ceiling with chandelier', stage: 'completed' },
    ],
    relatedServiceSlugs: ['renovation', 'gypsum-ceiling'],
  },
  {
    slug: 'rectangular-warm-lit-ceiling',
    groupId: 'P01',
    title: 'Warm-Lit Rectangular Ceiling',
    category: 'Gypsum Ceiling',
    featured: false,
    coverAssetId: 'B01-001',
    summary:
      'Clean rectangular gypsum false ceiling with recessed warm cove lighting and evenly spaced downlights.',
    designNotes: [
      'Minimalist rectangular geometry suited to contemporary living rooms.',
      'Warm indirect cove light paired with functional downlights.',
    ],
    media: [
      { assetId: 'B01-001', caption: 'Rectangular warm-lit false ceiling', stage: 'completed' },
      { assetId: 'B03-005', caption: 'Video view of rectangular minimalist false ceiling', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'residential-interior-design'],
  },
  {
    slug: 'radial-gypsum-installation',
    groupId: 'P04',
    title: 'Radial Gypsum Ceiling Installation',
    category: 'Installation / Transformations',
    featured: false,
    coverAssetId: 'B01-007',
    summary:
      'On-site installation of a custom radial flower-shaped gypsum ceiling showing framework, open lighting channels and craftsmanship.',
    designNotes: [
      'Hand-measured radial symmetry cut and fitted on site.',
      'Open cove channels prepared for concealed strip lighting.',
    ],
    media: [
      { assetId: 'B01-007', caption: 'Installer working on radial gypsum ceiling on site', stage: 'in-progress' },
      { assetId: 'B01-008', caption: 'Unfinished radial flower-shaped gypsum framework', stage: 'in-progress' },
      { assetId: 'B02-006', caption: 'Radial gypsum ceiling with open lighting channels', stage: 'in-progress' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'turnkey-interiors'],
  },
  {
    slug: 'ceiling-framework-installation',
    groupId: 'P15',
    title: 'Ceiling Framework & Finishing Sequence',
    category: 'Installation / Transformations',
    featured: false,
    coverAssetId: 'B03-014',
    summary:
      'Step-by-step on-site sequence showing metal ceiling framing, gypsum board fixing and final surface finishing.',
    designNotes: [
      'Demonstrates underlying metal grid alignment before boarding.',
      'Clean jointing and lighting cutout preparation.',
    ],
    media: [
      { assetId: 'B03-014', caption: 'Framework, panel installation and finishing video', stage: 'in-progress' },
    ],
    relatedServiceSlugs: ['renovation', 'turnkey-interiors'],
  },
  {
    slug: 'linear-led-ceiling-designs',
    groupId: 'P05',
    title: 'Minimalist Linear LED Ceiling Details',
    category: 'Architectural Lighting',
    featured: false,
    coverAssetId: 'B01-009',
    summary:
      'Collection of minimalist rectangular and floating grooved ceiling concepts featuring linear LED profile lighting.',
    designNotes: [
      'Collection of distinct linear LED ceiling details.',
      'Crisp grooved recesses house sleek linear light bars.',
    ],
    media: [
      { assetId: 'B01-009', caption: 'Rectangular ceiling with linear LED profile', stage: 'completed' },
      { assetId: 'B01-010', caption: 'Floating grooved ceiling with integrated linear lights', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'commercial-interior-design'],
  },
  {
    slug: 'geometric-chandelier-ceiling',
    groupId: 'P03',
    title: 'Geometric Chandelier Ceiling Detail',
    category: 'Installation / Transformations',
    featured: false,
    coverAssetId: 'B01-006',
    summary:
      'Circular and diamond-pattern gypsum ceiling paired with a central chandelier, shown in finished and under-construction views.',
    designNotes: [
      'Interlocking circular and diamond geometry.',
      'Includes an under-construction framing reference view.',
    ],
    media: [
      { assetId: 'B01-006', caption: 'Completed circular and diamond-pattern ceiling with chandelier', stage: 'completed' },
      { assetId: 'B02-005', caption: 'Same ceiling pattern under construction on site', stage: 'in-progress' },
    ],
    relatedServiceSlugs: ['renovation', 'gypsum-ceiling'],
  },
  {
    slug: 'decorative-panel-installation',
    groupId: 'P17',
    title: 'Decorative Slatted Panel Installation',
    category: 'Wall & Woodwork Details',
    featured: false,
    coverAssetId: 'B03-017',
    summary:
      'On-site installation footage showing craftsmen handling and fitting slatted decorative panels.',
    designNotes: [
      'Careful alignment of prefabricated slatted panels during installation.',
    ],
    media: [
      { assetId: 'B03-017', caption: 'Installers handling slatted decorative panels', stage: 'in-progress' },
    ],
    relatedServiceSlugs: ['custom-furniture', 'turnkey-interiors'],
  },
  {
    slug: 'rounded-perimeter-ceiling',
    groupId: 'P11',
    title: 'Rounded Perimeter Lighting Ceiling',
    category: 'Architectural Lighting',
    featured: false,
    coverAssetId: 'B03-006',
    summary:
      'Rounded-rectangle gypsum ceiling with continuous warm perimeter cove lighting.',
    designNotes: ['Softly radiused corners with even warm perimeter wash.'],
    media: [
      { assetId: 'B03-006', caption: 'Rounded rectangle ceiling with warm perimeter lighting', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling'],
  },
  {
    slug: 'amber-lit-ceiling',
    groupId: 'P13',
    title: 'Amber-Lit Rounded Ceiling',
    category: 'Architectural Lighting',
    featured: false,
    coverAssetId: 'B03-009',
    summary: 'Rounded false ceiling featuring warm amber cove illumination.',
    designNotes: ['Warm amber-toned indirect lighting for cosy evening ambiance.'],
    media: [
      { assetId: 'B03-009', caption: 'Rounded amber-lit ceiling walkthrough', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling', 'residential-interior-design'],
  },
  {
    slug: 'angular-geometric-ceiling',
    groupId: 'P06',
    title: 'Angular Geometric Backlit Ceiling',
    category: 'Gypsum Ceiling',
    featured: false,
    coverAssetId: 'B01-011',
    summary:
      'Dark-toned angular geometric ceiling with warm backlit perimeter recesses.',
    designNotes: ['Bold angular lines highlighted by warm concealed backlighting.'],
    media: [
      { assetId: 'B01-011', caption: 'Angular geometric warm-backlit ceiling', stage: 'completed' },
    ],
    relatedServiceSlugs: ['gypsum-ceiling'],
  },
];

export function getProjectBySlug(slug: string): ProjectCollection | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCollection[] {
  return PROJECTS.filter((p) => p.featured).sort(
    (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
  );
}
