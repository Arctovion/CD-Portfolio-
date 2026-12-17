import { HERO_IMAGE, PORTFOLIO_PROJECTS } from './portfolioProjects'

/** High-quality demo imagery used as fallback when a project has no uploaded image */
export const DEMO_IMAGES = PORTFOLIO_PROJECTS.map((p) => p.images[0].src)

export const HERO_DEMO = HERO_IMAGE

export function demoImageFor(index: number) {
  return DEMO_IMAGES[index % DEMO_IMAGES.length]
}
