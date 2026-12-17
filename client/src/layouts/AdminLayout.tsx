import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings2,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/content', label: 'Site Content', icon: Settings2 },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
]

export default function AdminLayout() {
  const { admin, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  if (loading) {
    return (
      <div className="login-page">
        <p className="muted">Checking session...</p>
      </div>
    )
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="admin-shell">
      {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}
      <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
        <div>
          <div className="brand">
            DINESH<span>.</span>C
          </div>
          <p className="muted" style={{ margin: '0.4rem 0 0', fontSize: '0.85rem' }}>
            Portfolio Admin
          </p>
        </div>
        <nav>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              onClick={() => setOpen(false)}
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div style={{ marginTop: 'auto' }}>
          <p className="muted" style={{ fontSize: '0.82rem', marginBottom: '0.6rem' }}>
            {admin.email}
          </p>
          <button
            className="nav-item"
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-top">
          <button className="btn ghost mobile-sidebar-btn" onClick={() => setOpen(true)}>
            <Menu size={16} /> Menu
          </button>
          <div />
          <a className="btn ghost" href="/" target="_blank" rel="noreferrer">
            View site
          </a>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
