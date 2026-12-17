import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client'
import type { Message, Project } from '../../types'

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [messages, setMessages] = useState<Message[]>([])

  useEffect(() => {
    Promise.all([api.getAdminProjects(), api.getMessages()])
      .then(([p, m]) => {
        setProjects(p)
        setMessages(m)
      })
      .catch(() => undefined)
  }, [])

  const unread = messages.filter((m) => !m.read).length
  const withImages = projects.filter((p) => p.image).length

  return (
    <div>
      <h1 className="display" style={{ fontSize: '2rem', marginTop: 0 }}>
        Dashboard
      </h1>
      <p className="muted">Overview of your portfolio CMS.</p>

      <div className="stats">
        <div className="stat">
          <span className="muted">Projects</span>
          <strong>{projects.length}</strong>
        </div>
        <div className="stat">
          <span className="muted">With photos</span>
          <strong>{withImages}</strong>
        </div>
        <div className="stat">
          <span className="muted">Unread messages</span>
          <strong>{unread}</strong>
        </div>
      </div>

      <div className="panel">
        <h3 style={{ marginTop: 0 }}>Quick actions</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
          <Link className="btn primary" to="/admin/projects">
            Add / edit projects
          </Link>
          <Link className="btn" to="/admin/content">
            Edit site content
          </Link>
          <Link className="btn ghost" to="/admin/messages">
            View messages
          </Link>
        </div>
      </div>
    </div>
  )
}
