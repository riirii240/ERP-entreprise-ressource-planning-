"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

interface ProfileContextType {
  profilePicture: string | null
  setProfilePicture: (picture: string | null) => void
  updateProfilePicture: (picture: string | null) => void
  clearProfilePicture: () => void
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [profilePicture, setProfilePicture] = useState<string | null>(null)

  // Load profile picture from localStorage on mount
  useEffect(() => {
    if (user?.id) {
      const savedPicture = localStorage.getItem(`profile_picture_${user.id}`)
      if (savedPicture) {
        setProfilePicture(savedPicture)
      }
    }
  }, [user?.id])

  // Save profile picture to localStorage whenever it changes
  useEffect(() => {
    if (user?.id && profilePicture !== null) {
      localStorage.setItem(`profile_picture_${user.id}`, profilePicture)
    }
  }, [profilePicture, user?.id])

  const updateProfilePicture = (picture: string | null) => {
    setProfilePicture(picture)
  }

  const clearProfilePicture = () => {
    setProfilePicture(null)
    if (user?.id) {
      localStorage.removeItem(`profile_picture_${user.id}`)
    }
  }

  return (
    <ProfileContext.Provider value={{
      profilePicture,
      setProfilePicture,
      updateProfilePicture,
      clearProfilePicture
    }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const context = useContext(ProfileContext)
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider')
  }
  return context
}
