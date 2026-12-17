export interface WorkCategory {
  slug: string
  title: string
  detail: string
  image: string
}

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: 'architectural-visualisation',
    title: 'Architectural Visualisation',
    detail:
      'Exterior and interior stills that communicate massing, materials and daylight with clarity for clients and stakeholders.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&h=900&q=85',
  },
  {
    slug: 'interior-look-development',
    title: 'Interior Look Development',
    detail:
      'Furniture layout, material storytelling and mood lighting crafted for residential, hospitality and commercial spaces.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&h=900&q=85',
  },
  {
    slug: 'environment-set-dressing',
    title: 'Environment & Set Dressing',
    detail:
      'Context landscapes, props and atmosphere that place architecture into a believable living world.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&h=900&q=85',
  },
  {
    slug: 'walkthrough-cinematic',
    title: 'Walkthrough & Cinematic Still Frames',
    detail:
      'Camera composition, keyframe motion and polished frames ready for presentations, reels and marketing.',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&h=900&q=85',
  },
]

export const CATEGORY_TITLES = WORK_CATEGORIES.map((c) => c.title)

export function getCategoryBySlug(slug?: string) {
  return WORK_CATEGORIES.find((c) => c.slug === slug)
}

export function getCategoryByTitle(title?: string) {
  return WORK_CATEGORIES.find((c) => c.title === title)
}

export function otherCategories(slug: string) {
  return WORK_CATEGORIES.filter((c) => c.slug !== slug)
}
