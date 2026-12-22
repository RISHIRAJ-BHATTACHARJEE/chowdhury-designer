export const BUSINESS = {
  name: 'Chowdhury Designer',
  tagline: 'Designed with Vision. Crafted with Precision.',
  baseCity: 'Tinsukia',
  baseState: 'Assam',
  country: 'India',
  locationLabel: 'Tinsukia, Assam, India',
  serviceAreaSummary:
    'Serving Tinsukia, Assam, Arunachal Pradesh, Nagaland, and across Northeast India (availability confirmed during consultation).',
  coverageCities: [
    'Tinsukia',
    'Dibrugarh',
    'Sivasagar',
    'Jorhat',
    'Guwahati',
    'Itanagar',
    'Pasighat',
    'Dimapur',
    'Kohima',
  ],
  coverageStates: [
    'Assam',
    'Arunachal Pradesh',
    'Nagaland',
    'Meghalaya',
    'Manipur',
    'Mizoram',
    'Tripura',
    'Sikkim',
  ],
  experienceYears: '7 years',
  completedProjects: '13+',
  specialisedServicesCount: '7',
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'chowdhurydesigners@gmail.com',
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/chowdhury_designer/',
  instagramHandle: '@chowdhury_designer',
} as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation & Requirements',
    description:
      'Discuss your space, functional needs, aesthetic preferences, site location and approximate budget.',
  },
  {
    step: '02',
    title: 'Concept & Design',
    description:
      'Explore ceiling profiles, lighting layouts, wall finishes and spatial concepts tailored to your rooms.',
  },
  {
    step: '03',
    title: 'Material Selection & Quotation',
    description:
      'Review proposed materials, finishes and lighting specifications alongside a clear project quotation.',
  },
  {
    step: '04',
    title: 'Execution & Installation',
    description:
      'Coordinated on-site framing, gypsum work, electrical coordination, panelling and surface finishing.',
  },
  {
    step: '05',
    title: 'Final Handover',
    description:
      'Walkthrough of finished spaces, lighting checks and completion handover.',
  },
] as const;
