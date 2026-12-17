import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar({ brand }: { brand: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [left, right] = brand.includes('.') ? brand.split(/\.(.+)/) : [brand, '']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`site-nav is-visible ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap-wide inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden />
          <span className="brand-text">
            {left}
            {right !== undefined && right !== '' ? <span className="brand-dot">.{right}</span> : <span className="brand-dot">.</span>}
          </span>
        </a>

        <button className="nav-toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <a href="#work" onClick={() => setOpen(false)}>Work</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#skills" onClick={() => setOpen(false)}>Toolkit</a>
          <a href="#experience" onClick={() => setOpen(false)}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}
