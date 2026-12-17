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
    image: '/work/villa-01.webp',
  },
  {
    slug: 'interior-look-development',
    title: 'Interior Look Development',
    detail:
      'Furniture layout, material storytelling and mood lighting crafted for residential, hospitality and commercial spaces.',
    image: '/work/home-07.webp',
  },
  {
    slug: 'environment-set-dressing',
    title: 'Environment & Set Dressing',
    detail:
      'Context landscapes, props and atmosphere that place architecture into a believable living world.',
    image: '/work/sunrise-01.webp',
  },
  {
    slug: 'walkthrough-cinematic',
    title: 'Walkthrough & Cinematic Still Frames',
    detail:
      'Camera composition, keyframe motion and polished frames ready for presentations, reels and marketing.',
    image: '/work/vehicle-four-view-01.webp',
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
