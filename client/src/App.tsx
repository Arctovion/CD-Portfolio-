import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import Projects from './pages/admin/Projects'
import Content from './pages/admin/Content'
import Messages from './pages/admin/Messages'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CategoryPage />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="content" element={<Content />} />
            <Route path="messages" element={<Messages />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
