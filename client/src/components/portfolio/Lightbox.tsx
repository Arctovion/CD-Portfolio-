import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { mediaUrl } from '../../api/client'

interface LightboxProps {
  open: boolean
  title: string
  images: string[]
  captions?: string[]
  index: number
  onClose: () => void
  onIndexChange: (index: number) => void
}

export function Lightbox({
  open,
  title,
  images,
  captions,
  index,
  onClose,
  onIndexChange,
}: LightboxProps) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndexChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, index, images.length, onClose, onIndexChange])

  if (!open || !images.length) return null

  const caption = captions?.[index]
  const count = `${String(index + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`

  return createPortal(
    <div
      className="lightbox open"
      role="dialog"
      aria-modal="true"
      aria-label="Project gallery"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="lightbox-bar">
        <div>
          <div className="lightbox-kicker">PROJECT GALLERY</div>
          <div className="lightbox-title">{title}</div>
        </div>
        <div className="lightbox-meta">
          <span>{count}</span>
          <button type="button" className="lightbox-icon" onClick={onClose} aria-label="Close gallery">
            <X size={20} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="lightbox-nav prev"
        onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
        aria-label="Previous image"
      >
        <ChevronLeft size={28} />
      </button>

      <figure className="lightbox-figure">
        <img src={mediaUrl(images[index])} alt={caption || title} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>

      <button
        type="button"
        className="lightbox-nav next"
        onClick={() => onIndexChange((index + 1) % images.length)}
        aria-label="Next image"
      >
        <ChevronRight size={28} />
      </button>
    </div>,
    document.body,
  )
}
