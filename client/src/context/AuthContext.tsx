import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api } from '../api/client'
import type { AdminUser } from '../types'

interface AuthContextValue {
  admin: AdminUser | null
  token: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('portfolio_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function bootstrap() {
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const me = await api.me()
        if (active) setAdmin(me)
      } catch {
        localStorage.removeItem('portfolio_token')
        if (active) {
          setToken(null)
          setAdmin(null)
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    bootstrap()
    return () => {
      active = false
    }
  }, [token])

  const value = useMemo<AuthContextValue>(
    () => ({
      admin,
      token,
      loading,
      login: async (email, password) => {
        const res = await api.login(email, password)
        localStorage.setItem('portfolio_token', res.token)
        setToken(res.token)
        setAdmin(res.admin)
      },
      logout: () => {
        localStorage.removeItem('portfolio_token')
        setToken(null)
        setAdmin(null)
      },
    }),
    [admin, token, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
