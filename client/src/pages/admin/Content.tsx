import { useEffect, useState, type FormEvent } from 'react'
import { Upload } from 'lucide-react'
import { api, mediaUrl } from '../../api/client'
import type { SiteContent } from '../../types'

export default function Content() {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [skillsText, setSkillsText] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState<'hero' | 'about' | null>(null)

  useEffect(() => {
    api
      .getContent()
      .then((data) => {
        setContent({
          ...data,
          aboutImage: data.aboutImage || '/work/about-portrait.webp',
        })
        setSkillsText(data.skills.join(', '))
      })
      .catch((err) => setError(err.message))
  }, [])

  async function onUpload(kind: 'hero' | 'about', file?: File | null) {
    if (!file || !content) return
    setUploading(kind)
    try {
      const res = await api.uploadImage(file)
      setContent({
        ...content,
        ...(kind === 'hero' ? { heroImage: res.url } : { aboutImage: res.url }),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(null)
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!content) return
    setSaving(true)
    setMessage('')
    setError('')
    try {
      const updated = await api.updateContent({
        ...content,
        skills: skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      })
      setContent(updated)
      setSkillsText(updated.skills.join(', '))
      setMessage('Site content saved.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (!content) {
    return <p className="muted">{error || 'Loading content...'}</p>
  }

  const founderPreview = `${(content.brand || 'DINESH.C')
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()}. / ${(content.role || '3D ARTIST').split(/[·|]/)[0].trim().toUpperCase()}`

  return (
    <div>
      <h1 className="display" style={{ fontSize: '2rem', marginTop: 0 }}>
        Site Content
      </h1>
      <p className="muted">Update hero copy, about text, founder panel and contact details.</p>

      <form className="panel admin-form" onSubmit={onSubmit}>
        <div className="row">
          <div className="field">
            <label>Brand (shows on About left panel)</label>
            <input
              value={content.brand}
              onChange={(e) => setContent({ ...content, brand: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Role line</label>
            <input
              value={content.role}
              onChange={(e) => setContent({ ...content, role: e.target.value })}
            />
          </div>
        </div>
        <p className="muted" style={{ margin: 0 }}>
          About label preview: <strong>{founderPreview}</strong>
        </p>
        <div className="field">
          <label>Headline</label>
          <input
            value={content.headline}
            onChange={(e) => setContent({ ...content, headline: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Lead paragraph</label>
          <textarea
            value={content.lead}
            onChange={(e) => setContent({ ...content, lead: e.target.value })}
          />
        </div>
        <div className="field">
          <label>About</label>
          <textarea
            value={content.about}
            onChange={(e) => setContent({ ...content, about: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Creative focus</label>
          <textarea
            value={content.aboutFocus}
            onChange={(e) => setContent({ ...content, aboutFocus: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Skills (comma separated)</label>
          <textarea value={skillsText} onChange={(e) => setSkillsText(e.target.value)} />
        </div>
        <div className="row">
          <div className="field">
            <label>Email</label>
            <input
              value={content.email}
              onChange={(e) => setContent({ ...content, email: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Phone</label>
            <input
              value={content.phone}
              onChange={(e) => setContent({ ...content, phone: e.target.value })}
            />
          </div>
        </div>
        <div className="field">
          <label>Location</label>
          <input
            value={content.location}
            onChange={(e) => setContent({ ...content, location: e.target.value })}
          />
        </div>

        <label className="dropzone">
          <Upload size={18} style={{ marginBottom: 6 }} />
          <div>{uploading === 'hero' ? 'Uploading hero image...' : 'Upload hero background photo'}</div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => onUpload('hero', e.target.files?.[0])}
            disabled={!!uploading}
          />
        </label>
        {content.heroImage && (
          <div className="preview">
            <img src={mediaUrl(content.heroImage)} alt="Hero" />
          </div>
        )}

        <label className="dropzone">
          <Upload size={18} style={{ marginBottom: 6 }} />
          <div>
            {uploading === 'about' ? 'Uploading about photo...' : 'Upload About / founder photo (left panel)'}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => onUpload('about', e.target.files?.[0])}
            disabled={!!uploading}
          />
        </label>
        {content.aboutImage && (
          <div className="preview">
            <img src={mediaUrl(content.aboutImage)} alt="About" />
            <div className="muted" style={{ marginTop: 8 }}>
              Label: {founderPreview}
            </div>
          </div>
        )}

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
        <button className="btn primary" disabled={saving || !!uploading}>
          {saving ? 'Saving...' : 'Save content'}
        </button>
      </form>
    </div>
  )
}
