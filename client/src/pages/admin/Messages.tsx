import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { api } from '../../api/client'
import type { Message } from '../../types'

export default function Messages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState('')

  async function load() {
    const list = await api.getMessages()
    setMessages(list)
  }

  useEffect(() => {
    load().catch((err) => setError(err.message))
  }, [])

  async function markRead(id: string) {
    await api.markMessageRead(id)
    await load()
  }

  async function remove(id: string) {
    if (!confirm('Delete this message?')) return
    await api.deleteMessage(id)
    await load()
  }

  return (
    <div>
      <h1 className="display" style={{ fontSize: '2rem', marginTop: 0 }}>
        Messages
      </h1>
      <p className="muted">Contact form submissions from the portfolio site.</p>
      {error && <div className="alert error">{error}</div>}

      <div className="panel" style={{ display: 'grid', gap: '0.9rem' }}>
        {messages.map((msg) => (
          <article
            key={msg._id}
            style={{
              border: '1px solid var(--line)',
              borderRadius: 14,
              padding: '1rem',
              background: msg.read ? 'transparent' : 'rgba(200,146,74,0.06)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <strong>{msg.name}</strong>
                <div className="muted" style={{ fontSize: '0.9rem' }}>
                  {msg.email} · {new Date(msg.createdAt).toLocaleString()}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {!msg.read && (
                  <button className="btn ghost" onClick={() => markRead(msg._id)}>
                    Mark read
                  </button>
                )}
                <button className="btn danger" onClick={() => remove(msg._id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            {msg.subject && <p style={{ marginBottom: 0 }}><b>Subject:</b> {msg.subject}</p>}
            <p style={{ marginBottom: 0 }}>{msg.message}</p>
          </article>
        ))}
        {messages.length === 0 && <p className="muted">No messages yet.</p>}
      </div>
    </div>
  )
}
