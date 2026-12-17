import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { api, mediaUrl } from '../api/client'
import { Navbar } from '../components/portfolio/Navbar'
import { Reveal } from '../components/portfolio/Reveal'
import { FloatingActions } from '../components/portfolio/FloatingActions'
import { Lightbox } from '../components/portfolio/Lightbox'
import { HERO_DEMO, demoImageFor } from '../data/demoProjects'
import { galleryForProject, toDemoProjects } from '../data/portfolioProjects'
import {
  FEATURED_STORY,
  HIGHLIGHTS,
  SERVICES,
  TESTIMONIALS,
  TOOL_GROUPS,
} from '../data/siteExtras'
import type { Project, SiteContent } from '../types'

const fallbackContent: SiteContent = {
  brand: 'DINESH.C',
  role: '3D Artist · Architectural Visualisation',
  headline: 'SPACES SHAPED. THREE DIMENSIONS.',
  lead:
    'I’m Dinesh C, a 3D Artist and Generalist creating architectural exteriors, residential interiors, commercial spaces and 3D vehicle presentations. I work across modelling, materials, lighting, environment setup and rendering.',
  about:
    'I’m a 3D Artist with experience in product visualisation and architectural/interior visualisation. My workflow includes understanding the brief, modelling, UV preparation, material creation, lighting, environment setup, camera composition and final rendering.',
  aboutFocus:
    'I enjoy combining technical accuracy with clear visual storytelling to create polished images and walkthroughs for client presentations.',
  skills: [
    'Blender',
    'Unreal Engine',
    'D5 Render',
    'SketchUp',
    '3ds Max',
    'Substance Painter',
    'Substance Sampler',
    'Gaea 2.0',
    'Adobe Photoshop',
    'After Effects',
    'Premiere Pro',
    'Environment Creation',
    '3D Modelling',
    'UVs & Texturing',
    'Materials & Lighting',
    'Keyframe Animation',
  ],
  experience: [
    {
      date: 'FEB 2025 — OCT 2026',
      title: '3D Generalist',
      company: 'Amora Media Production Pvt. Ltd.',
      points: [
        '3D visual tours, interior and exterior visualisation, renders and walkthroughs.',
        'Produced realistic presentation imagery with attention to detail and accuracy.',
        'Focused on immersive quality and polished visual communication.',
      ],
    },
    {
      date: 'SEP 2023 — OCT 2024',
      title: 'Junior 3D Artist',
      company: 'Zealous Service',
      points: [
        'Product visualisation assets, modelling optimisation, texturing, lighting and rendering.',
        'Prepared production-ready assets for e-commerce and presentation use.',
      ],
    },
  ],
  education: [
    { title: 'B.Sc. Advanced Animation', detail: 'Dr. M.G.R. Educational and Research Institute · 2023' },
  ],
  process: [
    { step: '01', title: 'Understand', detail: 'Review brief, references, drawings and design intent.' },
    { step: '02', title: 'Model', detail: 'Create or refine geometry and prepare scene assets.' },
    { step: '03', title: 'Develop', detail: 'Build materials, textures and realistic surface detail.' },
    { step: '04', title: 'Set the Scene', detail: 'Create the environment and supporting visual context.' },
    { step: '05', title: 'Light & Compose', detail: 'Establish mood, lighting and clear camera framing.' },
    { step: '06', title: 'Render & Polish', detail: 'Review, refine and prepare presentation-ready output.' },
  ],
  email: 'dineshvisuals05@gmail.com',
  phone: '+91 7200204059',
  location: 'Chennai, India',
  heroImage: HERO_DEMO,
  aboutImage: '/work/about-portrait.webp',
}

function projectImage(project: Project, index: number) {
  const gallery = galleryForProject(project)
  if (gallery[0]) return mediaUrl(gallery[0])
  if (project.image) return mediaUrl(project.image)
  return demoImageFor(index)
}

export default function Home() {
  const [content, setContent] = useState<SiteContent>(fallbackContent)
  const [projects, setProjects] = useState<Project[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null)
  const { scrollYProgress } = useScroll()
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    let active = true
    Promise.all([api.getContent(), api.getProjects()])
      .then(([site, list]) => {
        if (!active) return
        setContent({
          ...fallbackContent,
          ...site,
          skills: site.skills?.length ? site.skills : fallbackContent.skills,
          experience: site.experience?.length ? site.experience : fallbackContent.experience,
          education: site.education?.length ? site.education : fallbackContent.education,
          process: site.process?.length ? site.process : fallbackContent.process,
        })
        setProjects(list.length ? list : toDemoProjects())
      })
      .catch(() => {
        if (active) setProjects(toDemoProjects())
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (window.location.hash !== '#services') return
    const timer = window.setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
    return () => window.clearTimeout(timer)
  }, [])

  const headlineParts = content.headline.split('.')
  const titleLine = headlineParts[0]?.trim() || 'DESIGNING SPACES'
  const accentLine = headlineParts.slice(1).join('.').trim() || 'BUILDING WORLDS'
  const heroSrc = content.heroImage ? mediaUrl(content.heroImage) : HERO_DEMO
  const marqueeItems = [
    'Architectural Visualisation',
    'Interior Renders',
    'Environment Design',
    'Look Development',
    'Cinematic Lighting',
    'Unreal Engine',
    'Client Presentation Ready',
  ]

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.sendMessage(form)
      setForm({ name: '', email: '', subject: '', message: '' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <div className="grain" aria-hidden />
      <motion.div className="scroll-progress" style={{ width: progressWidth }} aria-hidden />
      <Navbar brand={content.brand || 'DINESH.C'} />
      <FloatingActions />

      <header className="hero full" id="home">
        <div className="hero-grid" aria-hidden />
        <div className="orb one" aria-hidden />
        <div className="orb two" aria-hidden />
        <div className="hero-media">
          <img src={heroSrc} alt="" loading="eager" />
        </div>
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-brand">
              {(content.brand || 'DINESH.C').split('.')[0]}
              <span>.{(content.brand || 'DINESH.C').split('.')[1] || 'C'}</span>
            </div>
            <div className="eyebrow">{content.role}</div>
            <h1>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.8 }}
                style={{ display: 'block' }}
              >
                {titleLine}.
              </motion.span>
              <motion.em
                initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                transition={{ delay: 0.35, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                {accentLine.replace(/\.$/, '')}.
              </motion.em>
            </h1>
            <p className="lead">{content.lead}</p>
            <div className="hero-actions">
              <a className="btn primary magnet" href="#work">
                View selected work <ArrowUpRight size={16} />
              </a>
              <a className="btn magnet" href="#contact">
                Start a project
              </a>
            </div>
            <div className="hero-meta">
              <span>Based in Chennai</span>
              <span>Open for freelance & full-time</span>
              <span>ArchViz · Interiors · Environments</span>
            </div>
          </motion.div>
        </div>
      </header>

      <div className="marquee full" aria-hidden>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`}>
              <b>◆</b> {item}
            </span>
          ))}
        </div>
      </div>

      <section className="highlights-band full">
        <div className="wrap-wide highlights-grid">
          {HIGHLIGHTS.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05}>
              <div className="highlight-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <main>
        <section className="section work-section full" id="work">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">01 / SELECTED WORK</span>
                  <h2>A closer look at my work</h2>
                </div>
                <p className="muted section-intro">
                  Architectural and interior visualisation projects. Select any render to view it full
                  size, or open a complete project gallery.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="project-showcase">
            {projects.map((project, index) => {
              const gallery = galleryForProject(project)
              const cover = projectImage(project, index)
              const mini1 = gallery[1] ? mediaUrl(gallery[1]) : cover
              const mini2 = gallery[2] ? mediaUrl(gallery[2]) : cover
              const count = gallery.length || 1
              return (
                <Reveal key={project._id} delay={index * 0.04}>
                  <article className="project-row">
                    <div className="project-copy">
                      <div className="project-number">
                        {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                      </div>
                      <div className="project-type">{project.category}</div>
                      <h3>{project.title}</h3>
                      <p className="project-desc">{project.description}</p>
                      {project.software && <div className="project-tools">{project.software}</div>}
                      <button
                        type="button"
                        className="project-btn"
                        onClick={() => setLightbox({ project, index: 0 })}
                      >
                        View all {count} renders <ArrowUpRight size={16} />
                      </button>
                    </div>
                    <div className="project-visual">
                      <button
                        type="button"
                        className="project-main"
                        onClick={() => setLightbox({ project, index: 0 })}
                      >
                        <img src={cover} alt={project.title} loading="lazy" />
                      </button>
                      <button
                        type="button"
                        className="project-mini"
                        onClick={() => setLightbox({ project, index: Math.min(1, count - 1) })}
                      >
                        <img src={mini1} alt="" loading="lazy" />
                      </button>
                      <button
                        type="button"
                        className="project-mini"
                        onClick={() => setLightbox({ project, index: Math.min(2, count - 1) })}
                      >
                        <img src={mini2} alt="" loading="lazy" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">02 / SERVICES</span>
                  <h2>What I can deliver</h2>
                </div>
                <p className="muted section-intro">
                  End-to-end visualisation support for studios, architects and product teams who need
                  clear, presentation-ready imagery.
                </p>
              </div>
            </Reveal>
            <div className="services-grid">
              {SERVICES.map((service, index) => (
                <Reveal key={service.slug} delay={index * 0.06}>
                  <Link className="service-card service-link" to={`/work/${service.slug}`}>
                    <div className="service-thumb">
                      <img src={service.image} alt="" loading="lazy" />
                    </div>
                    <span className="service-num">{String(index + 1).padStart(2, '0')}</span>
                    <h3>
                      {service.title} <ArrowUpRight size={18} />
                    </h3>
                    <p className="muted">{service.detail}</p>
                    <span className="service-cta">View live projects</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section featured-section" id="story">
          <div className="wrap-wide featured-layout">
            <Reveal className="featured-media">
              <img src={FEATURED_STORY.image} alt="" loading="lazy" />
            </Reveal>
            <Reveal delay={0.1} className="featured-copy">
              <span className="num">03 / APPROACH</span>
              <h2 className="display featured-title">{FEATURED_STORY.title}</h2>
              <p className="eyebrow" style={{ marginTop: '1rem' }}>
                {FEATURED_STORY.subtitle}
              </p>
              <p className="muted">{FEATURED_STORY.body}</p>
              <ul className="feature-list">
                {FEATURED_STORY.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="section" id="about">
          <div className="wrap-wide">
            <Reveal delay={0.05}>
              <div className="about-layout">
                <aside className="about-mark">
                  <img
                    className="about-photo"
                    src={mediaUrl(content.aboutImage || '/work/about-portrait.webp')}
                    alt={`${content.brand} portrait`}
                    loading="lazy"
                  />
                  <span className="about-photo-label">
                    {(content.brand || 'DINESH.C')
                      .replace(/\./g, ' ')
                      .replace(/\s+/g, ' ')
                      .trim()
                      .toUpperCase()}
                    . / {(content.role || '3D ARTIST').split(/[·|]/)[0].trim().toUpperCase()}
                  </span>
                </aside>

                <div className="about-copy">
                  <span className="num">02 / ABOUT ME</span>
                  <h2 className="display about-title">From the first model to the final frame.</h2>
                  <p className="about-lead">{content.about}</p>
                  <p className="muted">{content.aboutFocus}</p>

                  <div className="about-experience">
                    {content.experience.map((job) => (
                      <div className="experience-row" key={`${job.company}-${job.title}`}>
                        <time>{job.date}</time>
                        <div>
                          <strong>
                            {job.title} · {job.company}
                          </strong>
                          <span>{job.points[0]}</span>
                        </div>
                      </div>
                    ))}
                    {content.education.map((edu) => (
                      <div className="experience-row" key={edu.title}>
                        <time>{edu.detail.match(/\d{4}/)?.[0] || 'EDU'}</time>
                        <div>
                          <strong>{edu.title}</strong>
                          <span>{edu.detail}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="about-contacts">
                    <a href={`mailto:${content.email}`}>
                      <Mail size={16} /> {content.email}
                    </a>
                    <a href={`tel:${content.phone.replace(/\s/g, '')}`}>
                      <Phone size={16} /> {content.phone}
                    </a>
                    <span>
                      <MapPin size={16} /> {content.location}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">05 / TOOLKIT</span>
                  <h2>Skills & software</h2>
                </div>
                <p className="muted section-intro">
                  A practical toolkit spanning modelling, look development, rendering and finishing.
                </p>
              </div>
            </Reveal>
            <div className="toolkit-board">
              {TOOL_GROUPS.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.07}>
                  <div className="toolkit-row">
                    <div className="toolkit-label">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <h3>{group.title}</h3>
                    </div>
                    <ul className="toolkit-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">06 / WORKFLOW</span>
                  <h2>From brief to final frame</h2>
                </div>
              </div>
            </Reveal>
            <div className="process-grid">
              {content.process.map((item, index) => (
                <Reveal key={item.step} delay={index * 0.04}>
                  <div className="process-item">
                    <b>{item.step}</b>
                    <h3>{item.title}</h3>
                    <p className="muted" style={{ margin: 0 }}>
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">07 / CAREER</span>
                  <h2>Experience & education</h2>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="two-col">
                <div>
                  {content.experience.map((job) => (
                    <div className="experience" key={`${job.company}-${job.title}`}>
                      <span className="date">{job.date}</span>
                      <h3>{job.title}</h3>
                      <b>{job.company}</b>
                      <ul>
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="education-panel">
                  <div className="eyebrow">Education</div>
                  {content.education.map((edu) => (
                    <div key={edu.title} className="edu-item">
                      <h3>{edu.title}</h3>
                      <p className="muted">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="voices">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">08 / NOTES</span>
                  <h2>What collaborators value</h2>
                </div>
              </div>
            </Reveal>
            <div className="testimonial-grid">
              {TESTIMONIALS.map((item, index) => (
                <Reveal key={item.name} delay={index * 0.08}>
                  <blockquote className="testimonial-card">
                    <p>“{item.quote}”</p>
                    <footer>
                      <strong>{item.name}</strong>
                      <span className="muted">{item.role}</span>
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap-wide">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">09 / CONTACT</span>
                  <h2>Let's build the next frame</h2>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="contact-panel">
                <div>
                  <h3 className="display contact-title">Have a project or opportunity?</h3>
                  <p className="muted">
                    Open to 3D Artist, 3D Generalist and Architectural Visualisation roles — freelance
                    collaborations or full-time studio work.
                  </p>
                  <div className="about-contacts">
                    <a href={`mailto:${content.email}`}>
                      <Mail size={16} /> {content.email}
                    </a>
                    <a href={`tel:${content.phone.replace(/\s/g, '')}`}>
                      <Phone size={16} /> {content.phone}
                    </a>
                    <span>
                      <MapPin size={16} /> {content.location}
                    </span>
                  </div>
                </div>
                <form className="contact-form" onSubmit={onSubmit}>
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="subject">Subject</label>
                    <input
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      required
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    />
                  </div>
                  <button className="btn primary magnet" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : 'Send message'} <Send size={15} />
                  </button>
                  {status === 'sent' && <div className="alert success">Message sent. Thank you.</div>}
                  {status === 'error' && (
                    <div className="alert error">Could not send message. Try again.</div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap-wide footer-row">
          <span>© {new Date().getFullYear()} Dinesh C · 3D Artist & Visualisation</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>

      {lightbox && (
        <Lightbox
          open
          title={`${lightbox.project.title}`}
          images={galleryForProject(lightbox.project)}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(index) => setLightbox((current) => (current ? { ...current, index } : null))}
        />
      )}
    </>
  )
}
