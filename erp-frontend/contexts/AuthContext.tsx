"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { authService } from "@/lib/auth"

interface User {
  id: number
  name: string
  email: string
  telephone?: string
  poste?: string
  created_at: string
  updated_at: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const token = authService.getToken()
    if (token) {
      // Try to get user info from authService
      const userData = authService.getUser()
      if (userData) {
        setUser({
          id: userData.id,
          name: userData.name,
          email: userData.email,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        setError(null)
      }
      setLoading(false)
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)
      const response = await authService.login({ email, password })
      setUser({
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      return true
    } catch (err: any) {
      setError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = async (): Promise<void> => {
    try {
      setLoading(true)
      authService.logout()
    } catch (err: any) {
      console.error('Logout error:', err)
    } finally {
      setUser(null)
      setError(null)
      setLoading(false)
    }
  }

  const updateUser = (userData: Partial<User>) => {
    setUser(prevUser => {
      if (prevUser) {
        return { ...prevUser, ...userData }
      }
      return null
    })
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}