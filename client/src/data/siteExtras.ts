import { WORK_CATEGORIES } from './categories'

/** Services on home = live category map used by admin + detail pages */
export const SERVICES = WORK_CATEGORIES.map(({ title, detail, slug, image }) => ({
  title,
  detail,
  slug,
  image,
}))

export const HIGHLIGHTS = [
  { value: '02+', label: 'Years professional experience' },
  { value: '40+', label: 'Visualisation frames delivered' },
  { value: '02', label: 'Studios collaborated with' },
  { value: '100%', label: 'Focus on presentation quality' },
]

export const TESTIMONIALS = [
  {
    quote:
      'Dinesh brought clarity to our design intent. The exterior package felt cinematic and client-ready within a tight schedule.',
    name: 'Project Lead',
    role: 'Amora Media Production',
  },
  {
    quote:
      'Strong modelling discipline and thoughtful lighting. The e-commerce assets were clean, realistic and production friendly.',
    name: 'Art Direction',
    role: 'Zealous Service',
  },
]

export const TOOL_GROUPS = [
  {
    title: 'Modelling & Scene',
    items: ['Blender', '3ds Max', 'SketchUp', 'Unreal Engine'],
  },
  {
    title: 'Look & Materials',
    items: ['Substance Painter', 'Substance Sampler', 'D5 Render', 'Gaea 2.0'],
  },
  {
    title: 'Finish & Motion',
    items: ['Photoshop', 'Premiere Pro', 'After Effects', 'Keyframe Animation'],
  },
]

export const FEATURED_STORY = {
  title: 'From massing to mood',
  subtitle: 'A typical visualisation journey',
  body: 'Every project starts with intent — drawings, references and the story the space should tell. Geometry is refined, materials are developed with physical response in mind, then lighting and camera work lock the emotional tone before final polish.',
  points: [
    'Clear brief interpretation and reference alignment',
    'Accurate modelling with presentation-ready topology',
    'Believable materials, soft lighting and strong composition',
  ],
  image:
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
}
