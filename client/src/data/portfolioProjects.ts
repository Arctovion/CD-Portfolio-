import type { Project } from '../types'

export interface GalleryImage {
  src: string
  alt: string
}

export interface PortfolioProjectSeed {
  id: string
  number: string
  type: string
  title: string
  category: string
  description: string
  software: string
  images: GalleryImage[]
  featured: boolean
  order: number
}

/** Real project sets extracted from Dinesh C portfolio renders */
export const PORTFOLIO_PROJECTS: PortfolioProjectSeed[] = [
  {
    id: 'villa',
    number: '01',
    type: 'ARCHITECTURE · EXTERIOR',
    title: 'Contemporary Villa',
    category: 'Architectural Visualisation',
    description:
      'A modern two-storey residence featuring warm timber cladding, stone textures, a balcony and carefully layered facade elements.',
    software: 'Exterior modelling · Materials · Lighting · Rendering',
    featured: true,
    order: 1,
    images: [
      { src: '/work/villa-01.webp', alt: 'Three-quarter exterior view of the contemporary villa' },
      { src: '/work/villa-02.webp', alt: 'Front elevation view of the villa' },
      { src: '/work/villa-03.webp', alt: 'Alternate exterior perspective of the villa' },
    ],
  },
  {
    id: 'residence',
    number: '02',
    type: 'ARCHITECTURE · FACADE STUDY',
    title: 'Modern Minimal Residence',
    category: 'Architectural Visualisation',
    description:
      'A clean residential facade study with strong vertical frames, contrasting textures, a front boundary wall and a detailed entry gate.',
    software: 'Facade visualisation · Scene composition · Rendering',
    featured: true,
    order: 2,
    images: [
      { src: '/work/residence-01.webp', alt: 'Three-quarter exterior view of the minimal residence' },
      { src: '/work/residence-02.webp', alt: 'Front-facing exterior elevation' },
      { src: '/work/residence-03.webp', alt: 'Side perspective of the residence' },
      { src: '/work/residence-04.webp', alt: 'Wide street-side view of the facade' },
      { src: '/work/residence-05.webp', alt: 'Alternate street-side perspective of the facade' },
    ],
  },
  {
    id: 'home',
    number: '03',
    type: 'INTERIOR · RESIDENTIAL',
    title: 'Warm Contemporary Home',
    category: 'Interior Look Development',
    description:
      'A collection of warm residential interiors, combining soft neutral finishes, wood detailing, bedroom furniture, a dining area and living spaces.',
    software: 'Interior modelling · Materials · Lighting · Rendering',
    featured: true,
    order: 3,
    images: [
      { src: '/work/home-01.webp', alt: 'Bedroom with wardrobe and study desk' },
      { src: '/work/home-02.webp', alt: 'Bedroom view across the bed and wardrobe' },
      { src: '/work/home-03.webp', alt: 'Bedroom with wardrobe and window seating area' },
      { src: '/work/home-04.webp', alt: 'Bedroom with built-in wardrobe and work desk' },
      { src: '/work/home-05.webp', alt: 'Warm-toned kitchen area' },
      { src: '/work/home-06.webp', alt: 'Dining space with timber ceiling details' },
      { src: '/work/home-07.webp', alt: 'Living room with feature wall and sofa' },
      { src: '/work/home-08.webp', alt: 'Interior hallway and TV wall' },
      { src: '/work/home-09.webp', alt: 'Living and dining area with glazing' },
      { src: '/work/home-10.webp', alt: 'Alternate living room view' },
    ],
  },
  {
    id: 'kitchen',
    number: '04',
    type: 'INTERIOR · KITCHEN',
    title: 'Teal Modular Kitchen',
    category: 'Interior Look Development',
    description:
      'A compact contemporary kitchen with teal cabinetry, dark counters, a herringbone backsplash and a connected breakfast counter.',
    software: 'Kitchen visualisation · Cabinet detailing · Lighting',
    featured: false,
    order: 4,
    images: [
      { src: '/work/kitchen-01.webp', alt: 'Breakfast counter and kitchen entrance' },
      { src: '/work/kitchen-02.webp', alt: 'Front view of the kitchen and breakfast counter' },
      { src: '/work/kitchen-03.webp', alt: 'Teal modular kitchen with herringbone backsplash' },
      { src: '/work/kitchen-04.webp', alt: 'Kitchen cabinetry and breakfast nook angle' },
      { src: '/work/kitchen-05.webp', alt: 'Kitchen counter and upper cabinet perspective' },
      { src: '/work/kitchen-06.webp', alt: 'U-shaped teal kitchen layout' },
      { src: '/work/kitchen-07.webp', alt: 'Reverse angle of the kitchen interior' },
    ],
  },
  {
    id: 'sunrise',
    number: '05',
    type: 'COMMERCIAL · COUNTER DESIGN',
    title: 'SUNRISE Retail Counter',
    category: 'Environment & Set Dressing',
    description:
      'A branded service counter concept using a deep green and yellow palette, bright interior lighting and multiple presentation angles.',
    software: 'Commercial interior · Product-style detailing · Rendering',
    featured: true,
    order: 5,
    images: [
      { src: '/work/sunrise-01.webp', alt: 'Three-quarter view of the SUNRISE service counter' },
      { src: '/work/sunrise-02.webp', alt: 'Front view of the SUNRISE counter' },
      { src: '/work/sunrise-03.webp', alt: 'Top view showing the counter layout' },
      { src: '/work/sunrise-04.webp', alt: 'Close view of the service counter and display' },
      { src: '/work/sunrise-05.webp', alt: 'Alternate angle of the retail counter interior' },
    ],
  },
  {
    id: 'vehicle-four-view',
    number: '06',
    type: '3D VEHICLE MODELLING · PRODUCT VISUALISATION',
    title: 'Performance Vehicle — 4-View Study',
    category: 'Walkthrough & Cinematic Still Frames',
    description:
      'A dark, aggressive performance vehicle presented through four clean studio views: front three-quarter, top, front and rear three-quarter.',
    software: 'Vehicle form · 3D presentation · Multi-view rendering',
    featured: false,
    order: 6,
    images: [
      { src: '/work/vehicle-four-view-01.webp', alt: 'Front three-quarter view' },
      { src: '/work/vehicle-four-view-02.webp', alt: 'Top view' },
      { src: '/work/vehicle-four-view-03.webp', alt: 'Front view' },
      { src: '/work/vehicle-four-view-04.webp', alt: 'Rear three-quarter view' },
    ],
  },
]

export const HERO_IMAGE = '/work/villa-01.webp'

export function toDemoProjects(): Project[] {
  return PORTFOLIO_PROJECTS.map((p) => ({
    _id: `demo-${p.id}`,
    title: p.title,
    category: p.category,
    description: p.description,
    image: p.images[0]?.src || '',
    images: p.images.map((img) => img.src),
    software: p.software,
    featured: p.featured,
    order: p.order,
    published: true,
  }))
}

export function galleryForProject(project: Project): string[] {
  if (project.images?.length) return project.images
  if (project.image) return [project.image]
  return []
}
