import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { api, mediaUrl } from '../api/client'
import { Navbar } from '../components/portfolio/Navbar'
import { Reveal } from '../components/portfolio/Reveal'
import { FloatingActions } from '../components/portfolio/FloatingActions'
import { DEMO_IMAGES, HERO_DEMO, demoImageFor } from '../data/demoProjects'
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
  role: '3D Artist · 3D Visualisation Artist',
  headline: 'DESIGNING SPACES. BUILDING WORLDS.',
  lead: 'I create architectural visualisations, realistic 3D scenes and immersive environments through modelling, materials, lighting and cinematic composition.',
  about:
    'I am a 3D Artist and 3D Visualisation Artist with professional experience in 3D modelling, architectural visual tours, interior and exterior visualisations, and presentation-ready renders. I care about how a space feels — not only how it looks.',
  aboutFocus:
    'I aim to communicate design intent with believable materials, considered lighting, strong composition and attention to detail that holds up in client presentations.',
  skills: [
    'Blender',
    '3ds Max',
    'SketchUp',
    'Unreal Engine',
    'D5 Render',
    'Substance Painter',
    'Lighting',
    'Environment Creation',
  ],
  experience: [
    {
      date: 'FEB 2025 — OCT 2026',
      title: '3D Generalist',
      company: 'Amora Media Production Pvt Ltd',
      points: [
        'Created 3D visual tours and interior / exterior visualisations for client presentations.',
        'Produced realistic renders and walkthroughs with attention to detail and accuracy.',
        'Focused on immersive quality and polished visual communication.',
      ],
    },
    {
      date: 'SEP 2023 — OCT 2024',
      title: 'Junior 3D Artist',
      company: 'Zealous Service',
      points: [
        'Optimised low-poly and high-poly models for e-commerce visualisation.',
        'Worked on texturing, lighting and rendering for realistic assets.',
        'Prepared AR / VR-ready models to quality and performance requirements.',
      ],
    },
  ],
  education: [
    { title: 'B.Sc. Advanced Animation', detail: 'Dr. M.G.R. Educational and Research Institute · 2023' },
    { title: 'HSC', detail: 'Lamech Matriculation Higher Secondary School · 2020' },
  ],
  process: [
    { step: '01', title: 'Understand', detail: 'Review brief, references, drawings and design intent.' },
    { step: '02', title: 'Model', detail: 'Create or refine geometry and prepare scene assets.' },
    { step: '03', title: 'Develop', detail: 'Build materials, textures and realistic surface detail.' },
    { step: '04', title: 'Set the Scene', detail: 'Create the environment and supporting visual context.' },
    { step: '05', title: 'Light & Compose', detail: 'Establish mood, lighting and clear camera framing.' },
    { step: '06', title: 'Render & Polish', detail: 'Review, refine and prepare presentation-ready output.' },
  ],
  email: 'dammydinesh1@gmail.com',
  phone: '+91 7200204059',
  location: 'Maduravoyal, Chennai, India',
  heroImage: '',
}

function projectImage(project: Project, index: number) {
  if (project.image) return mediaUrl(project.image)
  return demoImageFor(index)
}

export default function Home() {
  const [content, setContent] = useState<SiteContent>(fallbackContent)
  const [projects, setProjects] = useState<Project[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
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
        setProjects(list.length ? list : demoFallbackProjects())
      })
      .catch(() => {
        if (active) setProjects(demoFallbackProjects())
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
                  <h2>Projects that shape atmosphere</h2>
                </div>
                <p className="muted section-intro">
                  A focused selection of architectural and interior visualisation studies — built around
                  material honesty, light and clear storytelling.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="work-grid-fixed">
            {projects.map((project, index) => (
              <Reveal key={project._id} delay={index * 0.05}>
                <article className="project-card">
                  <div className="project-media">
                    <img src={projectImage(project, index)} alt={project.title} loading="lazy" />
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
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="num">04 / PROFILE</span>
                  <h2>About the artist</h2>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="two-col about-grid">
                <div>
                  <p className="about-lead">{content.about}</p>
                  <p className="muted">
                    My process moves from understanding the design and building the model, to creating
                    materials, setting the environment, shaping the lighting and delivering polished
                    visuals that feel intentional and ready for stakeholders.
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
                <div className="focus-panel">
                  <div className="eyebrow">Creative focus</div>
                  <h3 className="display focus-title">Realism. Atmosphere. Storytelling.</h3>
                  <p className="muted">{content.aboutFocus}</p>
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
    </>
  )
}

function demoFallbackProjects(): Project[] {
  return [
    {
      _id: 'demo-1',
      title: 'Coastal Residence Exterior',
      category: 'Architectural Visualisation',
      description: 'Facade materials, soft daylight and landscaped context for a modern coastal villa.',
      image: DEMO_IMAGES[0],
      featured: true,
      order: 1,
      published: true,
    },
    {
      _id: 'demo-2',
      title: 'Warm Minimal Living Room',
      category: 'Interior Look Development',
      description: 'Material-driven interior with layered lighting and refined furniture composition.',
      image: DEMO_IMAGES[1],
      featured: true,
      order: 2,
      published: true,
    },
    {
      _id: 'demo-3',
      title: 'Concrete Courtyard Study',
      category: 'Architectural Visualisation',
      description: 'Massing, shadow play and tactile concrete surfaces under evening ambience.',
      image: DEMO_IMAGES[2],
      featured: false,
      order: 3,
      published: true,
    },
    {
      _id: 'demo-4',
      title: 'Open Kitchen Concept',
      category: 'Interior Look Development',
      description: 'Cabinetry detailing, natural light shafts and lifestyle-ready camera framing.',
      image: DEMO_IMAGES[3],
      featured: false,
      order: 4,
      published: true,
    },
    {
      _id: 'demo-5',
      title: 'Hillside Pavilion',
      category: 'Environment & Set Dressing',
      description: 'Environment dressing, topography and cinematic dusk lighting for a pavilion scene.',
      image: DEMO_IMAGES[4],
      featured: true,
      order: 5,
      published: true,
    },
    {
      _id: 'demo-6',
      title: 'Boutique Lounge Atmosphere',
      category: 'Walkthrough & Cinematic Still Frames',
      description: 'Mood, materials and accent lighting developed for a boutique hospitality space.',
      image: DEMO_IMAGES[5],
      featured: false,
      order: 6,
      published: true,
    },
  ]
}
