import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { api, mediaUrl } from '../api/client'
import { Navbar } from '../components/portfolio/Navbar'
import { FloatingActions } from '../components/portfolio/FloatingActions'
import { Reveal } from '../components/portfolio/Reveal'
import {
  getCategoryBySlug,
  otherCategories,
  type WorkCategory,
} from '../data/categories'
import { demoImageFor } from '../data/demoProjects'
import type { Project, SiteContent } from '../types'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const [projects, setProjects] = useState<Project[]>([])
  const [brand, setBrand] = useState('DINESH.C')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
    Promise.all([api.getProjects(), api.getContent()])
      .then(([list, content]: [Project[], SiteContent]) => {
        if (!active) return
        setProjects(list)
        setBrand(content.brand || 'DINESH.C')
      })
      .catch(() => undefined)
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
                    ? `${filtered.length} live project${filtered.length > 1 ? 's' : ''} mapped from admin.`
                    : 'No projects mapped yet. Add projects in admin with this category.'}
              </p>
            </div>

            <div className="work-grid-fixed">
              {filtered.map((project, index) => (
                <Reveal key={project._id} delay={index * 0.05}>
                  <article className="project-card">
                    <div className="project-media">
                      <img
                        src={project.image ? mediaUrl(project.image) : demoImageFor(index)}
                        alt={project.title}
                        loading="lazy"
                      />
                      <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="project-body">
                      <small>{project.category}</small>
                      <h3>{project.title}</h3>
                      <p className="muted">{project.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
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
