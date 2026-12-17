import { useEffect, useState, type FormEvent } from 'react'
import { Trash2, Upload, X } from 'lucide-react'
import { api, mediaUrl } from '../../api/client'
import { CATEGORY_TITLES } from '../../data/categories'
import type { Project } from '../../types'

const emptyForm = {
  title: '',
  category: CATEGORY_TITLES[0],
  description: '',
  software: '',
  image: '',
  images: [] as string[],
  featured: false,
  order: 0,
  published: true,
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  async function load() {
    const list = await api.getAdminProjects()
    setProjects(list)
  }

  useEffect(() => {
    load().catch((err) => setError(err.message))
  }, [])

  function startEdit(project: Project) {
    const images = project.images?.length
      ? project.images
      : project.image
        ? [project.image]
        : []
    setEditingId(project._id)
    setForm({
      title: project.title,
      category: project.category,
      description: project.description,
      software: project.software || '',
      image: project.image || images[0] || '',
      images,
      featured: project.featured,
      order: project.order,
      published: project.published,
    })
  }

  function reset() {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  async function onUpload(files?: FileList | null) {
    if (!files?.length) return
    setUploading(true)
    setError('')
    try {
      const uploaded: string[] = []
      for (const file of Array.from(files)) {
        const res = await api.uploadImage(file)
        uploaded.push(res.url)
      }
      setForm((f) => {
        const images = [...f.images, ...uploaded]
        return {
          ...f,
          images,
          image: f.image || images[0] || '',
        }
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  function removeImage(url: string) {
    setForm((f) => {
      const images = f.images.filter((img) => img !== url)
      return {
        ...f,
        images,
        image: images[0] || '',
      }
    })
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = {
        ...form,
        image: form.image || form.images[0] || '',
        images: form.images.length ? form.images : form.image ? [form.image] : [],
      }
      if (editingId) {
        await api.updateProject(editingId, payload)
      } else {
        await api.createProject(payload)
      }
      reset()
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  async function onDelete(id: string) {
    if (!confirm('Delete this project?')) return
    await api.deleteProject(id)
    if (editingId === id) reset()
    await load()
  }

  return (
    <div>
      <h1 className="display" style={{ fontSize: '2rem', marginTop: 0 }}>
        Projects
      </h1>
      <p className="muted">Upload photos and manage portfolio project galleries dynamically.</p>

      <div
        className="admin-projects-grid"
        style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 420px) 1fr', gap: '1rem' }}
      >
        <form className="panel admin-form" onSubmit={onSubmit}>
          <h3 style={{ margin: 0 }}>{editingId ? 'Edit project' : 'Add project'}</h3>
          <div className="field">
            <label>Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
          </div>
          <div className="field">
            <label>Category (maps to live service page)</label>
            <select
              required
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {CATEGORY_TITLES.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>
          <div className="field">
            <label>Software / pipeline note</label>
            <input
              value={form.software}
              onChange={(e) => setForm((f) => ({ ...f, software: e.target.value }))}
              placeholder="Materials · Lighting · Rendering"
            />
          </div>
          <div className="row">
            <div className="field">
              <label>Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
              />
            </div>
            <div className="field">
              <label>Published</label>
              <select
                value={form.published ? 'yes' : 'no'}
                onChange={(e) => setForm((f) => ({ ...f, published: e.target.value === 'yes' }))}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
          </div>
          <label className="dropzone">
            <Upload size={18} style={{ marginBottom: 6 }} />
            <div>{uploading ? 'Uploading...' : 'Click to upload gallery photos (multi-select)'}</div>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => onUpload(e.target.files)}
              disabled={uploading}
            />
          </label>
          {form.images.length > 0 && (
            <div className="admin-gallery-preview">
              {form.images.map((url) => (
                <div key={url} className="admin-gallery-item">
                  <img src={mediaUrl(url)} alt="" />
                  <button type="button" aria-label="Remove image" onClick={() => removeImage(url)}>
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
          {error && <div className="alert error">{error}</div>}
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button className="btn primary" disabled={saving || uploading}>
              {saving ? 'Saving...' : editingId ? 'Update project' : 'Create project'}
            </button>
            {editingId && (
              <button type="button" className="btn ghost" onClick={reset}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="panel" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Gallery</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project._id}>
                  <td>
                    {project.image ? (
                      <img className="thumb" src={mediaUrl(project.image)} alt="" />
                    ) : (
                      <div className="thumb" />
                    )}
                  </td>
                  <td>
                    <button
                      className="btn ghost"
                      style={{ padding: '0.4rem 0.7rem' }}
                      onClick={() => startEdit(project)}
                    >
                      {project.title}
                    </button>
                  </td>
                  <td>{project.category}</td>
                  <td>{project.images?.length || (project.image ? 1 : 0)}</td>
                  <td>{project.published ? 'Live' : 'Draft'}</td>
                  <td>
                    <button className="btn danger" onClick={() => onDelete(project._id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={6} className="muted">
                    No projects yet. Add your first render.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
