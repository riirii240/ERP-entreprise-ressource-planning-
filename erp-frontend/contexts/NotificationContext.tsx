"use client"

import type React from "react"
import { createContext, useContext } from "react"
import { useToast } from "@/src/hooks/use-toast"

interface NotificationContextType {
  showSuccess: (message: string) => void
  showError: (message: string) => void
  showInfo: (message: string) => void
  showWarning: (message: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast()

  const showSuccess = (message: string) => {
    toast({
      title: "Succès",
      description: message,
      variant: "default",
    })
  }

  const showError = (message: string) => {
    toast({
      title: "Erreur",
      description: message,
      variant: "destructive",
    })
  }

  const showInfo = (message: string) => {
    toast({
      title: "Information",
      description: message,
    })
  }

  const showWarning = (message: string) => {
    toast({
      title: "Attention",
      description: message,
    })
  }

  return (
    <NotificationContext.Provider value={{ showSuccess, showError, showInfo, showWarning }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotification() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotification must be used within a NotificationProvider")
  }
  return context
}
