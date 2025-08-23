"use client"

import type React from "react"
import { useState } from "react"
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
import { useTheme } from "@/contexts/ThemeContext"
import { useNotification } from "@/contexts/NotificationContext"
import { 
  User, 
  Building, 
  Bell, 
  Shield, 
  Settings, 
  Database, 
  Download, 
  Upload, 
  Save,
  Globe,
  Clock,
  Palette
} from "lucide-react"
import ExportButtons from "./ExportButtons"

export default function ParametresPage() {
  const { user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { showSuccess, showError } = useNotification()

  const [profileData, setProfileData] = useState({
    nom: user?.name || "",
    email: user?.email || "",
    telephone: "",
    poste: ""
  })

  const [companyData, setCompanyData] = useState({
    nom: "Mon Entreprise",
    siret: "",
    adresse: "",
    ville: "",
    codePostal: "",
    pays: "France",
    telephone: "",
    email: "",
    siteWeb: ""
  })

  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: false,
    sms: false,
    marketing: false,
    security: true,
    updates: true
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: false,
    sessionTimeout: "30",
    passwordExpiry: "90"
  })

  const [systemSettings, setSystemSettings] = useState({
    langue: "fr",
    timezone: "Europe/Paris",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24h"
  })

  const handleSaveProfile = () => {
    showSuccess("Profil mis à jour avec succès")
  }

  const handleSaveCompany = () => {
    showSuccess("Informations de l'entreprise mises à jour")
  }

  const handleSaveNotifications = () => {
    showSuccess("Préférences de notifications sauvegardées")
  }

  const handleSaveSecurity = () => {
    showSuccess("Paramètres de sécurité mis à jour")
  }

  const handleSaveSystem = () => {
    showSuccess("Paramètres système sauvegardés")
  }

  const handleExportData = () => {
    showSuccess("Export des données en cours...")
    // Simulation d'export
  }

  const handleImportData = () => {
    showSuccess("Import des données en cours...")
    // Simulation d'import
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Paramètres
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Configurez votre application selon vos préférences
          </p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons 
            data={[
              { 
                "Nom": profileData.nom, 
                "Email": profileData.email, 
                "Téléphone": profileData.telephone, 
                "Poste": profileData.poste 
              },
              { 
                "Entreprise": companyData.nom, 
                "SIRET": companyData.siret, 
                "Adresse": companyData.adresse, 
                "Ville": companyData.ville, 
                "Code postal": companyData.codePostal, 
                "Pays": companyData.pays, 
                "Téléphone": companyData.telephone, 
                "Email": companyData.email, 
                "Site web": companyData.siteWeb 
              }
            ]}
            filename="parametres"
          />
          <Button variant="outline" onClick={handleImportData} className="bg-transparent">
            <Upload className="mr-2 h-4 w-4" />
            Importer
          </Button>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="profile" className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Profil</span>
          </TabsTrigger>
          <TabsTrigger value="company" className="flex items-center space-x-2">
            <Building className="h-4 w-4" />
            <span className="hidden sm:inline">Entreprise</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Sécurité</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Système</span>
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center space-x-2">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">Données</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5 text-blue-600" />
                Informations personnelles
              </CardTitle>
              <CardDescription>Gérez vos informations de profil</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Changer la photo
                  </Button>
                  <p className="text-sm text-gray-500">JPG, PNG ou GIF. Max 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="nom">Nom complet</Label>
                  <Input
                    id="nom"
                    value={profileData.nom}
                    onChange={(e) => setProfileData({ ...profileData, nom: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="telephone">Téléphone</Label>
                  <Input
                    id="telephone"
                    value={profileData.telephone}
                    onChange={(e) => setProfileData({ ...profileData, telephone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="poste">Poste</Label>
                  <Input
                    id="poste"
                    value={profileData.poste}
                    onChange={(e) => setProfileData({ ...profileData, poste: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveProfile}>
                  <Save className="mr-2 h-4 w-4" />
                  Sauvegarder le profil
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Company Settings */}
        <TabsContent value="company" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="mr-2 h-5 w-5 text-green-600" />
                Informations de l'entreprise
              </CardTitle>
              <CardDescription>Configurez les détails de votre entreprise</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="company-nom">Nom de l'entreprise</Label>
                  <Input
                    id="company-nom"
                    value={companyData.nom}
                    onChange={(e) => setCompanyData({ ...companyData, nom: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="siret">SIRET</Label>
                  <Input
                    id="siret"
                    value={companyData.siret}
                    onChange={(e) => setCompanyData({ ...companyData, siret: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="adresse">Adresse</Label>
                  <Input
                    id="adresse"
                    value={companyData.adresse}
                    onChange={(e) => setCompanyData({ ...companyData, adresse: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="ville">Ville</Label>
                  <Input
                    id="ville"
                    value={companyData.ville}
                    onChange={(e) => setCompanyData({ ...companyData, ville: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="codePostal">Code postal</Label>
                  <Input
                    id="codePostal"
                    value={companyData.codePostal}
                    onChange={(e) => setCompanyData({ ...companyData, codePostal: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="pays">Pays</Label>
                  <Input
                    id="pays"
                    value={companyData.pays}
                    onChange={(e) => setCompanyData({ ...companyData, pays: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="company-telephone">Téléphone</Label>
                  <Input
                    id="company-telephone"
                    value={companyData.telephone}
                    onChange={(e) => setCompanyData({ ...companyData, telephone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="company-email">Email</Label>
                  <Input
                    id="company-email"
                    type="email"
                    value={companyData.email}
                    onChange={(e) => setCompanyData({ ...companyData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="siteWeb">Site web</Label>
                <Input
                  id="siteWeb"
                  value={companyData.siteWeb}
                  onChange={(e) => setCompanyData({ ...companyData, siteWeb: e.target.value })}
                />
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveCompany}>
                  <Save className="mr-2 h-4 w-4" />
                  Sauvegarder l'entreprise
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
                    checked={notificationSettings.email}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, email: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notifications push</Label>
                    <p className="text-sm text-gray-500">Notifications dans le navigateur</p>
                  </div>
                  <Switch
                    checked={notificationSettings.push}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, push: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notifications SMS</Label>
                    <p className="text-sm text-gray-500">Notifications par SMS</p>
                  </div>
                  <Switch
                    checked={notificationSettings.sms}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, sms: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Marketing</Label>
                    <p className="text-sm text-gray-500">Recevoir des offres et promotions</p>
                  </div>
                  <Switch
                    checked={notificationSettings.marketing}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, marketing: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Alertes de sécurité</Label>
                    <p className="text-sm text-gray-500">Notifications importantes de sécurité</p>
                  </div>
                  <Switch
                    checked={notificationSettings.security}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, security: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Mises à jour</Label>
                    <p className="text-sm text-gray-500">Informations sur les nouvelles fonctionnalités</p>
                  </div>
                  <Switch
                    checked={notificationSettings.updates}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, updates: checked })}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveNotifications}>
                  <Save className="mr-2 h-4 w-4" />
                  Sauvegarder les notifications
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
                    checked={securitySettings.twoFactor}
                    onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, twoFactor: checked })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="sessionTimeout">Délai d'inactivité (minutes)</Label>
                  <Select
                    value={securitySettings.sessionTimeout}
                    onValueChange={(value) => setSecuritySettings({ ...securitySettings, sessionTimeout: value })}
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
                    value={securitySettings.passwordExpiry}
                    onValueChange={(value) => setSecuritySettings({ ...securitySettings, passwordExpiry: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 jours</SelectItem>
                      <SelectItem value="60">60 jours</SelectItem>
                      <SelectItem value="90">90 jours</SelectItem>
                      <SelectItem value="never">Jamais</SelectItem>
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
                <Button onClick={handleSaveSecurity}>
                  <Save className="mr-2 h-4 w-4" />
                  Sauvegarder la sécurité
                </Button>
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
                  <Select value={systemSettings.langue} onValueChange={(value) => setSystemSettings({ ...systemSettings, langue: value })}>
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
                  <Select value={systemSettings.timezone} onValueChange={(value) => setSystemSettings({ ...systemSettings, timezone: value })}>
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
                  <Select value={systemSettings.dateFormat} onValueChange={(value) => setSystemSettings({ ...systemSettings, dateFormat: value })}>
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

                <div>
                  <Label htmlFor="timeFormat">Format d'heure</Label>
                  <Select value={systemSettings.timeFormat} onValueChange={(value) => setSystemSettings({ ...systemSettings, timeFormat: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24h">24 heures</SelectItem>
                      <SelectItem value="12h">12 heures</SelectItem>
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
                <Button onClick={handleSaveSystem}>
                  <Save className="mr-2 h-4 w-4" />
                  Sauvegarder le système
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
