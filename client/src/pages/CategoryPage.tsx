import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { api, mediaUrl } from '../api/client'
import { Navbar } from '../components/portfolio/Navbar'
import { FloatingActions } from '../components/portfolio/FloatingActions'
import { Lightbox } from '../components/portfolio/Lightbox'
import { Reveal } from '../components/portfolio/Reveal'
import {
  getCategoryBySlug,
  otherCategories,
  type WorkCategory,
} from '../data/categories'
import { demoImageFor } from '../data/demoProjects'
import { galleryForProject, toDemoProjects } from '../data/portfolioProjects'
import type { Project, SiteContent } from '../types'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const [projects, setProjects] = useState<Project[]>([])
  const [brand, setBrand] = useState('DINESH.C')
  const [loading, setLoading] = useState(true)
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null)

  useEffect(() => {
    let active = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
    Promise.all([api.getProjects(), api.getContent()])
      .then(([list, content]: [Project[], SiteContent]) => {
        if (!active) return
        setProjects(list.length ? list : toDemoProjects())
        setBrand(content.brand || 'DINESH.C')
      })
      .catch(() => {
        if (active) setProjects(toDemoProjects())
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  const filtered = useMemo(() => {
    if (!category) return []
    return projects.filter((p) => p.category === category.title)
  }, [projects, category])

  const rest = useMemo(() => (slug ? otherCategories(slug) : []), [slug])

  if (!category) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <Navbar brand={brand} />
      <FloatingActions />

      <main className="category-page">
        <div className="wrap-wide category-top">
          <Link className="back-btn" to={{ pathname: '/', hash: 'services' }}>
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>

          <div className="category-hero">
            <div>
              <span className="eyebrow">Category</span>
              <h1 className="display category-title">{category.title}</h1>
              <p className="muted category-lead">{category.detail}</p>
            </div>
            <div className="category-hero-media">
              <img src={category.image} alt={category.title} />
            </div>
          </div>
        </div>

        <section className="section category-work">
          <div className="wrap-wide">
            <div className="section-head">
              <div>
                <span className="num">SELECTED WORK</span>
                <h2>Projects in this category</h2>
              </div>
              <p className="muted section-intro">
                {loading
                  ? 'Loading projects...'
                  : filtered.length
                    ? `${filtered.length} project set${filtered.length > 1 ? 's' : ''} — click any render to open the gallery.`
                    : 'No projects mapped yet. Add projects in admin with this category.'}
              </p>
            </div>

            <div className="work-grid-fixed">
              {filtered.map((project, index) => {
                const gallery = galleryForProject(project)
                const cover = gallery[0]
                  ? mediaUrl(gallery[0])
                  : project.image
                    ? mediaUrl(project.image)
                    : demoImageFor(index)
                return (
                  <Reveal key={project._id} delay={index * 0.05}>
                    <article className="project-card project-card-clickable">
                      <button
                        type="button"
                        className="project-media"
                        onClick={() => setLightbox({ project, index: 0 })}
                      >
                        <img src={cover} alt={project.title} loading="lazy" />
                        <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                        {gallery.length > 1 && (
                          <span className="project-count">{gallery.length} renders</span>
                        )}
                      </button>
                      <div className="project-body">
                        <small>{project.category}</small>
                        <h3>{project.title}</h3>
                        <p className="muted">{project.description}</p>
                        <button
                          type="button"
                          className="project-btn inline"
                          onClick={() => setLightbox({ project, index: 0 })}
                        >
                          Open gallery <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>

            {!loading && filtered.length === 0 && (
              <div className="empty-category">
                <p className="muted">
                  Projects for <strong>{category.title}</strong> will appear here once they are added
                  and published.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="section other-categories">
          <div className="wrap-wide">
            <div className="section-head">
              <div>
                <span className="num">MORE CATEGORIES</span>
                <h2>Explore the rest</h2>
              </div>
            </div>

            <div className="services-grid">
              {rest.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.06}>
                  <CategoryCard category={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {lightbox && (
        <Lightbox
          open
          title={lightbox.project.title}
          images={galleryForProject(lightbox.project)}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(index) => setLightbox((current) => (current ? { ...current, index } : null))}
        />
      )}
    </>
  )
}

function CategoryCard({ category }: { category: WorkCategory }) {
  return (
    <Link className="service-card service-link" to={`/work/${category.slug}`}>
      <div className="service-thumb">
        <img src={category.image} alt="" loading="lazy" />
      </div>
      <span className="service-num">View</span>
      <h3>
        {category.title} <ArrowUpRight size={18} />
      </h3>
      <p className="muted">{category.detail}</p>
    </Link>
  )
}
