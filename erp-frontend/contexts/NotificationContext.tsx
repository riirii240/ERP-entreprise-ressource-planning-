"use client"

import React, { createContext, useContext, useState, useCallback } from 'react'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
}

interface NotificationContextType {
  notifications: Notification[]
  showSuccess: (message: string, title?: string) => void
  showError: (message: string, title?: string) => void
  showWarning: (message: string, title?: string) => void
  showInfo: (message: string, title?: string) => void
  removeNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function useNotification() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = useCallback((notification: Omit<Notification, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newNotification = { ...notification, id }
    
    setNotifications(prev => [...prev, newNotification])

    // Auto-remove after duration (default: 5000ms)
    const duration = notification.duration || 5000
    setTimeout(() => {
      removeNotification(id)
    }, duration)
  }, [])

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }, [])

  const showSuccess = useCallback((message: string, title: string = 'Succès') => {
    addNotification({
      type: 'success',
      title,
      message,
      duration: 4000
    })
  }, [addNotification])

  const showError = useCallback((message: string, title: string = 'Erreur') => {
    addNotification({
      type: 'error',
      title,
      message,
      duration: 6000
    })
  }, [addNotification])

  const showWarning = useCallback((message: string, title: string = 'Attention') => {
    addNotification({
      type: 'warning',
      title,
      message,
      duration: 5000
    })
  }, [addNotification])

  const showInfo = useCallback((message: string, title: string = 'Information') => {
    addNotification({
      type: 'info',
      title,
      message,
      duration: 4000
    })
  }, [addNotification])

  const value = {
    notifications,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    removeNotification
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}
