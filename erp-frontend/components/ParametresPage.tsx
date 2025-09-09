"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/AuthContext"
import { useProfile } from "@/contexts/ProfileContext"
import { useTheme } from "@/contexts/ThemeContext"
import { useNotification } from "@/contexts/NotificationContext"
import { 
  fetchUserSettings, 
  updateUserProfile, 
  updateUserCompany, 
  updateUserNotifications, 
  updateUserSecurity, 
  updateUserSystem,
  changeUserPassword
} from "@/lib/api"
import {
  User,
  Bell,
  Shield,
  Settings,
  Database,
  Download,
  Upload,
  Save,
  Clock,
  Palette,
  Phone,
  Mail,
  MapPin,
  FileText,
  CheckCircle,
  AlertCircle,
  Trash2,
  Image
} from "lucide-react"


export default function ParametresPage() {
  const { user, updateUser } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { showSuccess, showError } = useNotification()
  const { profilePicture, updateProfilePicture, clearProfilePicture } = useProfile()

  const [profileData, setProfileData] = useState({
    nom: '',
    email: '',
    telephone: '',
    poste: ''
  })

  // Photo management state
  const [isUploading, setIsUploading] = useState(false)
  const [showImageEditor, setShowImageEditor] = useState(false)
  const [editedImage, setEditedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Notifications state
  const [notificationsFormData, setNotificationsFormData] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    orderUpdates: true,
    invoiceReminders: true,
    paymentConfirmations: true,
    systemAlerts: true
  })

  // Security state
  const [securityFormData, setSecurityFormData] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5,
    ipWhitelist: '',
    auditLogging: true,
    dataEncryption: true
  })

  // System state
  const [systemFormData, setSystemFormData] = useState({
    language: 'fr',
    timezone: 'Europe/Paris',
    dateFormat: 'DD/MM/YYYY',
    currency: 'EUR',
    decimalPlaces: 2,
    autoBackup: true,
    backupFrequency: 'daily',
    maintenanceMode: false
  })

  // Data state
  const [dataFormData, setDataFormData] = useState({
    dataRetention: 7,
    autoArchive: true,
    exportFormat: 'CSV',
    importValidation: true,
    dataSync: true,
    backupLocation: 'local'
  })

  // Photo management functions
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert('Le fichier est trop volumineux. Taille maximum: 2MB')
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setEditedImage(result)
        setShowImageEditor(true)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSavePhoto = async () => {
    if (!editedImage) return
    
    setIsUploading(true)
    try {
      // Here you would typically upload to your backend
      // For now, we'll just update the local state
      updateProfilePicture(editedImage)
      setShowImageEditor(false)
      setEditedImage(null)
      
      // Mark profile as modified
      markAsModified('profile')
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      alert('Photo de profil mise à jour avec succès!')
    } catch (error) {
      alert('Erreur lors de la mise à jour de la photo')
    } finally {
      setIsUploading(false)
    }
  }

  const handleCancelEdit = () => {
    setShowImageEditor(false)
    setEditedImage(null)
    if (!profilePicture) {
      clearProfilePicture()
    }
  }

  const handleRemovePhoto = () => {
    clearProfilePicture()
    setEditedImage(null)
    setShowImageEditor(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    markAsModified('profile')
  }

  const resetProfilePicture = () => {
    clearProfilePicture()
    setEditedImage(null)
    setShowImageEditor(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  // Loading states for each section
  const [loadingStates, setLoadingStates] = useState({
    profile: false,
    notifications: false,
    security: false,
    system: false,
    data: false,
    password: false
  })

  // Save functions for each tab
  const handleSaveProfile = async () => {
    setLoadingStates(prev => ({ ...prev, profile: true }))
    try {
      // Call the real API to update profile in database
      const response = await updateUserProfile({
        name: profileData.nom,
        email: profileData.email,
        telephone: profileData.telephone,
        poste: profileData.poste
      })
      
      // Update local user state with the response from database
      if (response.success && response.user) {
        updateUser({
          name: response.user.name,
          email: response.user.email,
          telephone: response.user.telephone,
          poste: response.user.poste
        })
      }
      
      markAsSaved('profile')
      showSuccess('Profil mis à jour avec succès!')
    } catch (error: any) {
      console.error('Profile update error:', error)
      showError('Erreur lors de la mise à jour du profil: ' + (error?.message || 'Erreur inconnue'))
    } finally {
      setLoadingStates(prev => ({ ...prev, profile: false }))
    }
  }

  const handleSaveNotifications = async () => {
    setLoadingStates(prev => ({ ...prev, notifications: true }))
    try {
      // Call the real API to update notification settings in database
      const response = await updateUserNotifications({
        email: notificationsFormData.emailNotifications,
        push: notificationsFormData.pushNotifications,
        sms: notificationsFormData.smsNotifications,
        marketing: notificationsFormData.marketingEmails,
        security: notificationsFormData.systemAlerts,
        updates: notificationsFormData.orderUpdates
      })
      
      if (response.success) {
        markAsSaved('notifications')
        showSuccess('Paramètres de notifications mis à jour avec succès!')
      }
    } catch (error: any) {
      console.error('Notifications update error:', error)
      showError('Erreur lors de la mise à jour des paramètres de notifications: ' + (error?.message || 'Erreur inconnue'))
    } finally {
      setLoadingStates(prev => ({ ...prev, notifications: false }))
    }
  }

  const handleSaveSecurity = async () => {
    setLoadingStates(prev => ({ ...prev, security: true }))
    try {
      // Call the real API to update security settings in database
      const response = await updateUserSecurity({
        twoFactor: securityFormData.twoFactorAuth,
        sessionTimeout: securityFormData.sessionTimeout.toString(),
        passwordExpiry: securityFormData.passwordExpiry.toString()
      })
      
      if (response.success) {
        markAsSaved('security')
        showSuccess('Paramètres de sécurité mis à jour avec succès!')
      }
    } catch (error: any) {
      console.error('Security update error:', error)
      showError('Erreur lors de la mise à jour des paramètres de sécurité: ' + (error?.message || 'Erreur inconnue'))
    } finally {
      setLoadingStates(prev => ({ ...prev, security: false }))
    }
  }

  const handleSaveSystem = async () => {
    setLoadingStates(prev => ({ ...prev, system: true }))
    try {
      // Call the real API to update system settings in database
      const response = await updateUserSystem({
        langue: systemFormData.language,
        timezone: systemFormData.timezone,
        dateFormat: systemFormData.dateFormat,
        timeFormat: '24h' // Default value since it's not in the form
      })
      
      if (response.success) {
        markAsSaved('system')
        showSuccess('Paramètres système mis à jour avec succès!')
      }
    } catch (error: any) {
      console.error('System update error:', error)
      showError('Erreur lors de la mise à jour des paramètres système: ' + (error?.message || 'Erreur inconnue'))
    } finally {
      setLoadingStates(prev => ({ ...prev, system: false }))
    }
  }

  const handleSaveData = async () => {
    setLoadingStates(prev => ({ ...prev, data: true }))
    try {
      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 1000))
      markAsSaved('data')
      showSuccess('Paramètres de données mis à jour avec succès!')
    } catch (error) {
      showError('Erreur lors de la mise à jour des paramètres de données')
    } finally {
      setLoadingStates(prev => ({ ...prev, data: false }))
    }
  }

  const handleSavePassword = async () => {
    setLoadingStates(prev => ({ ...prev, password: true }))
      
    if (passwordData.newPassword !== passwordData.confirmPassword) {
        showError("Les mots de passe ne correspondent pas");
        return;
      }
      
    try {
      // Call the real API to change password in database
      const response = await changeUserPassword({
        current_password: passwordData.currentPassword,
        new_password: passwordData.newPassword,
        new_password_confirmation: passwordData.confirmPassword
      });
      
      if (response.success) {
        showSuccess("Mot de passe mis à jour avec succès");
        
        // Clear password fields
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        });
        
        markAsSaved('password');
      }
    } catch (error: any) {
      console.error('Password change error:', error);
      showError("Erreur lors de la mise à jour du mot de passe: " + (error?.message || 'Erreur inconnue'));
    } finally {
      setLoadingStates(prev => ({ ...prev, password: false }))
    }
  }

  // Load user settings from API
  const loadUserSettings = async () => {
    try {
      // Load user settings from database
      const settingsResponse = await fetchUserSettings()
      if (settingsResponse.success && settingsResponse.settings) {
        const settings = settingsResponse.settings
        
        // Update notifications form data if available
        if (settings.notifications) {
          setNotificationsFormData(prev => ({
            ...prev,
            emailNotifications: settings.notifications.email ?? true,
            pushNotifications: settings.notifications.push ?? true,
            smsNotifications: settings.notifications.sms ?? false,
            marketingEmails: settings.notifications.marketing ?? false,
            orderUpdates: settings.notifications.updates ?? true,
            invoiceReminders: settings.notifications.invoiceReminders ?? true,
            paymentConfirmations: settings.notifications.paymentConfirmations ?? true,
            systemAlerts: settings.notifications.security ?? true
          }))
        }
        
        // Update security form data if available
        if (settings.security) {
          setSecurityFormData(prev => ({
            ...prev,
            twoFactorAuth: settings.security.twoFactor ?? false,
            sessionTimeout: parseInt(settings.security.sessionTimeout) || 30,
            passwordExpiry: parseInt(settings.security.passwordExpiry) || 90
          }))
        }
        
        // Update system form data if available
        if (settings.system) {
          setSystemFormData(prev => ({
            ...prev,
            language: settings.system.langue || 'fr',
            timezone: settings.system.timezone || 'Europe/Paris',
            dateFormat: settings.system.dateFormat || 'DD/MM/YYYY'
          }))
        }
        
        console.log('User settings loaded successfully:', settings)
      }
    } catch (error) {
      console.error('Failed to load user settings:', error)
      // Don't show error to user as this is not critical
    }
  }

  // Load settings on component mount and when user changes
  useEffect(() => {
    if (user) {
      // Initialize profile data with current user data
      setProfileData({
        nom: user.name || '',
        email: user.email || '',
        telephone: user.telephone || '',
        poste: user.poste || ''
      })
      
      // Load additional settings from database
      loadUserSettings()
    }
  }, [user])



  // Track unsaved changes
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState({
    profile: false,
    notifications: false,
    security: false,
    system: false,
    data: false,
    password: false
  })

  const markAsModified = (section: keyof typeof hasUnsavedChanges) => {
    setHasUnsavedChanges(prev => ({ ...prev, [section]: true }))
  }

  const markAsSaved = (section: keyof typeof hasUnsavedChanges) => {
    setHasUnsavedChanges(prev => ({ ...prev, [section]: false }))
  }

  // State setters for each section
  const setNotificationSettings = (data: any) => {
    // This would typically update the global notification settings
    console.log('Notification settings updated:', data)
  }

  const setSecuritySettings = (data: any) => {
    // This would typically update the global security settings
    console.log('Security settings updated:', data)
  }

  const setSystemSettings = (data: any) => {
    // This would typically update the global system settings
    console.log('System settings updated:', data)
  }

  const setDataSettings = (data: any) => {
    // This would typically update the global data settings
    console.log('Data settings updated:', data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20 space-y-8 animate-fade-in p-6">
      {/* Enhanced Header with better styling */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 rounded-3xl blur-3xl"></div>
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-6 shadow-2xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                <Settings className="h-8 w-8 text-white" />
              </div>
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-700 dark:from-white dark:via-blue-200 dark:to-indigo-300 bg-clip-text text-transparent">
            Paramètres
          </h1>
              </div>
        </div>
        
          </div>
        </div>
      </div>

      {/* Enhanced User Summary Card */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.01]">
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              {profilePicture ? (
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg border-2 border-white dark:border-gray-800">
                  <img 
                    src={profilePicture} 
                    alt="Photo de profil" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {user?.name?.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-white dark:border-gray-800 animate-pulse"></div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{user?.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-base">{user?.email}</p>
              {user?.telephone && <p className="text-sm text-gray-500 flex items-center mt-1"><Phone className="mr-2 h-4 w-4 text-blue-500" />{user.telephone}</p>}
              {user?.poste && <p className="text-sm text-gray-500 flex items-center mt-1"><FileText className="mr-2 h-4 w-4 text-purple-500" />{user.poste}</p>}
            </div>
            <div className="text-right">
              <Badge variant="outline" className="mb-2 px-3 py-1 text-xs border border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20">
                {Object.values(hasUnsavedChanges).some(Boolean) ? <><AlertCircle className="mr-1 h-3 w-3" />Modifications en attente</> : <><CheckCircle className="mr-1 h-3 w-3" />À jour</>}
              </Badge>
              <p className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-full flex items-center">
                <Clock className="mr-1 h-3 w-3" />Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Settings Tabs */}
      <Tabs defaultValue="profile" className="space-y-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5 rounded-2xl blur-xl"></div>
          <TabsList className="relative grid w-full grid-cols-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl rounded-2xl p-1.5">
            <TabsTrigger value="profile" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl transition-all duration-300 hover:scale-105">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Profil</span>
            {hasUnsavedChanges.profile && (
                <Badge variant="destructive" className="ml-2 text-[10px] animate-pulse">
                Modifié
              </Badge>
            )}
          </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl transition-all duration-300 hover:scale-105 text-sm">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl transition-all duration-300 hover:scale-105 text-sm">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Sécurité</span>
          </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl transition-all duration-300 hover:scale-105 text-sm">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Système</span>
          </TabsTrigger>
            <TabsTrigger value="data" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl transition-all duration-300 hover:scale-105 text-sm">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">Données</span>
          </TabsTrigger>
        </TabsList>
        </div>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-8">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.005]">
            <CardHeader className="bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-900/20 dark:to-purple-900/20 border-b border-blue-200/50 dark:border-blue-700/50">
              <CardTitle className="flex items-center text-xl">
                <div className="h-9 w-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <User className="h-4 w-4 text-white" />
                </div>
                Informations personnelles
              </CardTitle>
              <CardDescription className="text-base text-gray-600 dark:text-gray-400">Gérez vos informations de profil et votre identité</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  {profilePicture ? (
                    <div className="w-24 h-24 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-gray-800">
                      <img 
                        src={profilePicture} 
                        alt="Photo de profil" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-3 border-white dark:border-gray-800 animate-pulse flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-102"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Changer la photo
                  </Button>
                  {profilePicture && (
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-red-200 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-102"
                        onClick={handleRemovePhoto}
                      >
                        <Trash2 className="mr-2 h-4 w-4 text-red-500" />
                        Supprimer
                      </Button>
                </div>
                  )}
                  <p className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-full flex items-center"><FileText className="mr-1 h-3 w-3 text-blue-500" />JPG, PNG ou GIF. Max 2MB.</p>
              </div>
              </div>
              
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="nom" className="text-base font-semibold text-gray-700 dark:text-gray-300 flex items-center"><User className="mr-2 h-4 w-4 text-blue-500" />Nom complet</Label>
                  <Input
                    id="nom"
                    value={profileData.nom}
                    onChange={(e) => {
                      setProfileData({ ...profileData, nom: e.target.value });
                      markAsModified('profile');
                    }}
                    className="h-10 text-base border border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 rounded-xl shadow-sm hover:shadow-md"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-base font-semibold text-gray-700 dark:text-gray-300 flex items-center"><Mail className="mr-2 h-4 w-4 text-blue-500" />Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => {
                      setProfileData({ ...profileData, email: e.target.value });
                      markAsModified('profile');
                    }}
                    className="h-10 text-base border border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 rounded-xl shadow-sm hover:shadow-md"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="telephone" className="text-base font-semibold text-gray-700 dark:text-gray-300 flex items-center"><Phone className="mr-2 h-4 w-4 text-blue-500" />Téléphone</Label>
                  <Input
                    id="telephone"
                    value={profileData.telephone}
                    onChange={(e) => {
                      setProfileData({ ...profileData, telephone: e.target.value });
                      markAsModified('profile');
                    }}
                    className="h-10 text-base border border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 rounded-xl shadow-sm hover:shadow-md"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="poste" className="text-base font-semibold text-gray-700 dark:text-gray-300 flex items-center"><FileText className="mr-2 h-4 w-4 text-blue-500" />Poste</Label>
                  <Input
                    id="poste"
                    value={profileData.poste}
                    onChange={(e) => {
                      setProfileData({ ...profileData, poste: e.target.value });
                      markAsModified('profile');
                    }}
                    className="h-10 text-base border border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 rounded-xl shadow-sm hover:shadow-md"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button onClick={handleSaveProfile} disabled={loadingStates.profile} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-2.5 text-sm font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  {loadingStates.profile ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Sauvegarder le profil
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="mr-2 h-5 w-5 text-yellow-600" />
                Préférences de notifications
              </CardTitle>
              <CardDescription>Choisissez comment vous souhaitez être notifié</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notifications par email</Label>
                    <p className="text-sm text-gray-500">Recevoir les notifications par email</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.emailNotifications}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, emailNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notifications push</Label>
                    <p className="text-sm text-gray-500">Notifications dans le navigateur</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.pushNotifications}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, pushNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notifications SMS</Label>
                    <p className="text-sm text-gray-500">Notifications par SMS</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.smsNotifications}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, smsNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Marketing</Label>
                    <p className="text-sm text-gray-500">Recevoir des offres et promotions</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.marketingEmails}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, marketingEmails: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Alertes de sécurité</Label>
                    <p className="text-sm text-gray-500">Notifications importantes de sécurité</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.systemAlerts}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, systemAlerts: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Mises à jour</Label>
                    <p className="text-sm text-gray-500">Informations sur les nouvelles fonctionnalités</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.orderUpdates}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, orderUpdates: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Alertes de facturation</Label>
                    <p className="text-sm text-gray-500">Recevoir des rappels de paiement</p>
              </div>
                  <Switch
                    checked={notificationsFormData.invoiceReminders}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, invoiceReminders: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Confirmations de paiement</Label>
                    <p className="text-sm text-gray-500">Recevoir des confirmations de paiement</p>
                  </div>
                  <Switch
                    checked={notificationsFormData.paymentConfirmations}
                    onCheckedChange={(checked) => setNotificationsFormData({ ...notificationsFormData, paymentConfirmations: checked })}
                  />
                </div>
              </div>
              <div className="flex justify-end pt-3">
                <Button onClick={handleSaveNotifications} disabled={loadingStates.notifications} className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white px-6 py-2.5 text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-102">
                  {loadingStates.notifications ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Sauvegarder les notifications
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-5 w-5 text-red-600" />
                Sécurité et authentification
              </CardTitle>
              <CardDescription>Protégez votre compte et vos données</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Authentification à deux facteurs</Label>
                    <p className="text-sm text-gray-500">Ajouter une couche de sécurité supplémentaire</p>
                  </div>
                  <Switch
                    checked={securityFormData.twoFactorAuth}
                    onCheckedChange={(checked) => setSecurityFormData({ ...securityFormData, twoFactorAuth: checked })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="sessionTimeout">Délai d'inactivité (minutes)</Label>
                  <Select
                    value={securityFormData.sessionTimeout.toString()}
                    onValueChange={(value) => setSecurityFormData({ ...securityFormData, sessionTimeout: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 heure</SelectItem>
                      <SelectItem value="120">2 heures</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="passwordExpiry">Expiration du mot de passe (jours)</Label>
                  <Select
                    value={securityFormData.passwordExpiry.toString()}
                    onValueChange={(value) => setSecurityFormData({ ...securityFormData, passwordExpiry: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 jours</SelectItem>
                      <SelectItem value="60">60 jours</SelectItem>
                      <SelectItem value="90">90 jours</SelectItem>
                      <SelectItem value="180">180 jours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Sessions actives</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div>
                      <p className="font-medium">Session actuelle</p>
                      <p className="text-sm text-gray-500">Chrome sur Windows • Paris, France</p>
                      <p className="text-xs text-gray-400">Dernière activité: maintenant</p>
                    </div>
                    <Badge variant="default">Actuelle</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div>
                      <p className="font-medium">Session mobile</p>
                      <p className="text-sm text-gray-500">Safari sur iPhone • Lyon, France</p>
                      <p className="text-xs text-gray-400">Dernière activité: il y a 2 heures</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Révoquer
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSaveSecurity} disabled={loadingStates.security}>
                  {loadingStates.security ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Sauvegarder la sécurité
                    </>
                  )}
                </Button>
              </div>
              
              <Separator />
              
              {/* Password Change Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Changer le mot de passe</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="current_password">Mot de passe actuel</Label>
                    <Input
                      id="current_password"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      placeholder="Entrez votre mot de passe actuel"
                    />
                  </div>
                  <div>
                    <Label htmlFor="new_password">Nouveau mot de passe</Label>
                    <Input
                      id="new_password"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      placeholder="Entrez le nouveau mot de passe"
                    />
                  </div>
                  <div>
                    <Label htmlFor="new_password_confirmation">Confirmer le nouveau mot de passe</Label>
                    <Input
                      id="new_password_confirmation"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      placeholder="Confirmez le nouveau mot de passe"
                    />
                  </div>
                  <div className="flex items-end">
                    <Button onClick={handleSavePassword} disabled={loadingStates.password}>
                      {loadingStates.password ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Modification...
                        </>
                      ) : (
                        <>
                          <Shield className="mr-2 h-4 w-4" />
                          Changer le mot de passe
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="mr-2 h-5 w-5 text-purple-600" />
                Paramètres système
              </CardTitle>
              <CardDescription>Configurez les préférences générales de l'application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="langue">Langue</Label>
                  <Select value={systemFormData.language} onValueChange={(value) => setSystemFormData({ ...systemFormData, language: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="de">Deutsch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timezone">Fuseau horaire</Label>
                  <Select value={systemFormData.timezone} onValueChange={(value) => setSystemFormData({ ...systemFormData, timezone: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Europe/Paris">Paris (UTC+1/+2)</SelectItem>
                      <SelectItem value="Europe/London">Londres (UTC+0/+1)</SelectItem>
                      <SelectItem value="America/New_York">New York (UTC-5/-4)</SelectItem>
                      <SelectItem value="Asia/Tokyo">Tokyo (UTC+9)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="dateFormat">Format de date</Label>
                  <Select value={systemFormData.dateFormat} onValueChange={(value) => setSystemFormData({ ...systemFormData, dateFormat: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Palette className="h-5 w-5 text-purple-600" />
                  <div>
                    <Label>Thème</Label>
                    <p className="text-sm text-gray-500">Choisir entre le thème clair et sombre</p>
                  </div>
                </div>
                <Button variant="outline" onClick={toggleTheme}>
                  {theme === "light" ? "🌙" : "☀️"}
                  {theme === "light" ? "Sombre" : "Clair"}
                </Button>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSaveSystem} disabled={loadingStates.system}>
                  {loadingStates.system ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Sauvegarder le système
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Settings */}
        <TabsContent value="data" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="mr-2 h-5 w-5 text-indigo-600" />
                Gestion des données
              </CardTitle>
              <CardDescription>Gérez vos données et sauvegardes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center space-x-2">
                    <Database className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100">Sauvegarde automatique</h3>
                  </div>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Vos données sont automatiquement sauvegardées toutes les heures.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">24h</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Dernière sauvegarde</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Sauvegardes conservées</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">2.3GB</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Taille totale</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Télécharger une sauvegarde complète
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Upload className="mr-2 h-4 w-4" />
                    Restaurer depuis une sauvegarde
                  </Button>
                  <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
                    <Database className="mr-2 h-4 w-4" />
                    Vider le cache
                  </Button>
                </div>
                <div className="flex justify-end pt-3">
                  <Button onClick={handleSaveData} disabled={loadingStates.data} className="bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white px-6 py-2.5 text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-102">
                    {loadingStates.data ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Sauvegarde...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Sauvegarder les données
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Image Editor Modal */}
      {showImageEditor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
              <h3 className="text-xl font-bold flex items-center">
                <Image className="mr-2 h-5 w-5" />
                Éditer la photo de profil
              </h3>
              <p className="text-blue-100 mt-1">Ajustez et recadrez votre image</p>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex justify-center">
                <div className="relative">
                  {editedImage && (
                    <img 
                      src={editedImage} 
                      alt="Aperçu" 
                      className="max-w-full max-h-96 rounded-lg shadow-lg"
                    />
                  )}
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <Button 
                  variant="outline" 
                  onClick={handleCancelEdit}
                  className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  Annuler
                </Button>
                <Button 
                  onClick={handleSavePhoto}
                  disabled={isUploading}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                >
                  {isUploading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Sauvegarder
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}