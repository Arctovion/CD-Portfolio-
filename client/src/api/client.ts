const API_BASE = import.meta.env.VITE_API_URL || ''

function authHeaders(): HeadersInit {
  const token = localStorage.getItem('portfolio_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...authHeaders(),
      ...options.headers,
    },
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message || 'Request failed')
  }
  return data as T
}

export const api = {
  getContent: () => request<import('../types').SiteContent>('/api/content'),
  updateContent: (body: Partial<import('../types').SiteContent>) =>
    request<import('../types').SiteContent>('/api/content', {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  getProjects: () => request<import('../types').Project[]>('/api/projects'),
  getAdminProjects: () => request<import('../types').Project[]>('/api/projects/admin/all'),
  createProject: (body: Partial<import('../types').Project>) =>
    request<import('../types').Project>('/api/projects', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  updateProject: (id: string, body: Partial<import('../types').Project>) =>
    request<import('../types').Project>(`/api/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),
  deleteProject: (id: string) =>
    request<{ message: string }>(`/api/projects/${id}`, { method: 'DELETE' }),

  uploadImage: async (file: File) => {
    const form = new FormData()
    form.append('image', file)
    return request<{ url: string; filename: string }>('/api/upload', {
      method: 'POST',
      body: form,
    })
  },

  login: (email: string, password: string) =>
    request<{ token: string; admin: import('../types').AdminUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<import('../types').AdminUser>('/api/auth/me'),

  sendMessage: (body: { name: string; email: string; subject?: string; message: string }) =>
    request<import('../types').Message>('/api/messages', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  getMessages: () => request<import('../types').Message[]>('/api/messages'),
  markMessageRead: (id: string) =>
    request<import('../types').Message>(`/api/messages/${id}/read`, { method: 'PATCH' }),
  deleteMessage: (id: string) =>
    request<{ message: string }>(`/api/messages/${id}`, { method: 'DELETE' }),
}

export function mediaUrl(path?: string) {
  if (!path) return ''
  if (path.startsWith('http') || path.startsWith('data:')) return path
  // Frontend static assets in /public/work
  if (path.startsWith('/work/')) return path
  return `${API_BASE}${path}`
}
