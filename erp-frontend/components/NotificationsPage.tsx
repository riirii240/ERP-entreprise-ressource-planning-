"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { useNotification } from "@/contexts/NotificationContext"
import {
  Bell,
  Check,
  Archive,
  Settings,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Package,
  CreditCard,
  Trash2,
  BookMarkedIcon as MarkAsUnread,
} from "lucide-react"
import ExportButtons from "./ExportButtons"

interface Notification {
  id: number
  type: "info" | "success" | "warning" | "error"
  title: string
  message: string
  timestamp: string
  read: boolean
  category: "system" | "orders" | "payments" | "users" | "products"
  priority: "low" | "medium" | "high"
  actionUrl?: string
}

const notificationsData: Notification[] = [
  {
    id: 1,
    type: "warning",
    title: "Stock faible",
    message: "Le produit 'Ordinateur portable' a un stock de seulement 3 unités restantes.",
    timestamp: "2024-01-28T10:30:00",
    read: false,
    category: "products",
    priority: "high",
    actionUrl: "/produits",
  },
  {
    id: 2,
    type: "success",
    title: "Paiement reçu",
    message: "Paiement de 1,250.00 € reçu pour la facture FAC-2024-001.",
    timestamp: "2024-01-28T09:15:00",
    read: false,
    category: "payments",
    priority: "medium",
    actionUrl: "/paiements",
  },
  {
    id: 3,
    type: "info",
    title: "Nouvelle commande",
    message: "Commande CMD-2024-007 créée par Marie Dubois pour un montant de 450.00 €.",
    timestamp: "2024-01-28T08:45:00",
    read: true,
    category: "orders",
    priority: "medium",
    actionUrl: "/commandes",
  },
  {
    id: 4,
    type: "error",
    title: "Échec de paiement",
    message: "Le paiement pour la facture FAC-2024-005 a échoué. Carte expirée.",
    timestamp: "2024-01-27T16:20:00",
    read: false,
    category: "payments",
    priority: "high",
    actionUrl: "/paiements",
  },
  {
    id: 5,
    type: "info",
    title: "Nouveau client",
    message: "Un nouveau client 'Entreprise XYZ' s'est inscrit sur votre plateforme.",
    timestamp: "2024-01-27T14:10:00",
    read: true,
    category: "users",
    priority: "low",
    actionUrl: "/clients",
  },
  {
    id: 6,
    type: "success",
    title: "Sauvegarde terminée",
    message: "La sauvegarde automatique de vos données a été effectuée avec succès.",
    timestamp: "2024-01-27T02:00:00",
    read: true,
    category: "system",
    priority: "low",
  },
  {
    id: 7,
    type: "warning",
    title: "Facture en retard",
    message: "La facture FAC-2024-003 est en retard de paiement depuis 5 jours.",
    timestamp: "2024-01-26T12:00:00",
    read: false,
    category: "payments",
    priority: "high",
    actionUrl: "/factures",
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(notificationsData)
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const { showSuccess } = useNotification()

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    orderNotifications: true,
    paymentNotifications: true,
    stockNotifications: true,
    systemNotifications: false,
  })

  const markAsRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
    showSuccess("Notification marquée comme lue")
  }

  const markAsUnread = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: false } : n)))
    showSuccess("Notification marquée comme non lue")
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
    showSuccess("Notification supprimée")
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
    showSuccess("Toutes les notifications marquées comme lues")
  }

  const deleteAllRead = () => {
    setNotifications(notifications.filter((n) => !n.read))
    showSuccess("Notifications lues supprimées")
  }

  const getIcon = (type: string, category: string) => {
    if (type === "success") return <CheckCircle className="h-5 w-5 text-green-500" />
    if (type === "error") return <XCircle className="h-5 w-5 text-red-500" />
    if (type === "warning") return <AlertTriangle className="h-5 w-5 text-yellow-500" />

    switch (category) {
      case "orders":
        return <Package className="h-5 w-5 text-blue-500" />
      case "payments":
        return <CreditCard className="h-5 w-5 text-green-500" />
      case "users":
        return <User className="h-5 w-5 text-purple-500" />
      case "products":
        return <Package className="h-5 w-5 text-orange-500" />
      default:
        return <Info className="h-5 w-5 text-blue-500" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    const variants = {
      high: "destructive" as const,
      medium: "default" as const,
      low: "secondary" as const,
    }
    return (
      <Badge variant={variants[priority as keyof typeof variants]} className="text-xs">
        {priority === "high" ? "Haute" : priority === "medium" ? "Moyenne" : "Basse"}
      </Badge>
    )
  }

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "read" && !notification.read) return false
    if (filter === "unread" && notification.read) return false
    if (categoryFilter !== "all" && notification.category !== categoryFilter) return false
    return true
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Notifications
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gérez vos notifications • {unreadCount} non lue{unreadCount > 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons 
            data={notifications}
            filename="notifications"
          />
          <Button variant="outline" onClick={markAllAsRead} className="bg-transparent">
            <Check className="mr-2 h-4 w-4" />
            Tout marquer comme lu
          </Button>
          <Button variant="outline" onClick={deleteAllRead} className="bg-transparent">
            <Archive className="mr-2 h-4 w-4" />
            Archiver les lues
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass-effect">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{notifications.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
          </CardContent>
        </Card>
        <Card className="glass-effect">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{unreadCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Non lues</div>
          </CardContent>
        </Card>
        <Card className="glass-effect">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {notifications.filter((n) => n.priority === "high").length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Priorité haute</div>
          </CardContent>
        </Card>
        <Card className="glass-effect">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{notifications.filter((n) => n.read).length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Lues</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="notifications" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Paramètres</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-6">
          {/* Filters */}
          <Card className="glass-effect">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex space-x-2">
                  <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
                    Toutes
                  </Button>
                  <Button
                    variant={filter === "unread" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("unread")}
                  >
                    Non lues ({unreadCount})
                  </Button>
                  <Button
                    variant={filter === "read" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("read")}
                  >
                    Lues
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant={categoryFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCategoryFilter("all")}
                  >
                    Toutes catégories
                  </Button>
                  <Button
                    variant={categoryFilter === "orders" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCategoryFilter("orders")}
                  >
                    Commandes
                  </Button>
                  <Button
                    variant={categoryFilter === "payments" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCategoryFilter("payments")}
                  >
                    Paiements
                  </Button>
                  <Button
                    variant={categoryFilter === "products" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCategoryFilter("products")}
                  >
                    Produits
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="mr-2 h-5 w-5 text-blue-600" />
                Liste des notifications
              </CardTitle>
              <CardDescription>
                {filteredNotifications.length} notification{filteredNotifications.length > 1 ? "s" : ""} trouvée
                {filteredNotifications.length > 1 ? "s" : ""}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredNotifications.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Aucune notification trouvée</p>
                  </div>
                ) : (
                  filteredNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 rounded-lg border transition-all hover:shadow-md ${
                        notification.read
                          ? "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
                          : "bg-white dark:bg-gray-800 border-blue-200 dark:border-blue-800 shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                          <div className="mt-1">{getIcon(notification.type, notification.category)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3
                                className={`font-medium ${
                                  notification.read
                                    ? "text-gray-700 dark:text-gray-300"
                                    : "text-gray-900 dark:text-white"
                                }`}
                              >
                                {notification.title}
                              </h3>
                              {getPriorityBadge(notification.priority)}
                              {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />}
                            </div>
                            <p
                              className={`text-sm ${
                                notification.read
                                  ? "text-gray-600 dark:text-gray-400"
                                  : "text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {notification.message}
                            </p>
                            <div className="flex items-center space-x-4 mt-2">
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="h-3 w-3 mr-1" />
                                {new Date(notification.timestamp).toLocaleString("fr-FR")}
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {notification.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          {notification.actionUrl && (
                            <Button size="sm" variant="outline">
                              Voir
                            </Button>
                          )}
                          {notification.read ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markAsUnread(notification.id)}
                              className="p-2"
                            >
                              <MarkAsUnread className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markAsRead(notification.id)}
                              className="p-2"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="mr-2 h-5 w-5 text-purple-600" />
                Paramètres de notifications
              </CardTitle>
              <CardDescription>Configurez vos préférences de notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-medium">Notifications par email</div>
                    <div className="text-sm text-gray-500">Recevez les notifications importantes par email</div>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, emailNotifications: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-medium">Notifications push</div>
                    <div className="text-sm text-gray-500">Recevez les notifications dans le navigateur</div>
                  </div>
                  <Switch
                    checked={notificationSettings.pushNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, pushNotifications: checked })
                    }
                  />
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-medium mb-4">Types de notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium">Commandes</div>
                        <div className="text-sm text-gray-500">Nouvelles commandes et mises à jour</div>
                      </div>
                      <Switch
                        checked={notificationSettings.orderNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, orderNotifications: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium">Paiements</div>
                        <div className="text-sm text-gray-500">Paiements reçus et échecs</div>
                      </div>
                      <Switch
                        checked={notificationSettings.paymentNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, paymentNotifications: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium">Stock</div>
                        <div className="text-sm text-gray-500">Alertes de stock faible</div>
                      </div>
                      <Switch
                        checked={notificationSettings.stockNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, stockNotifications: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium">Système</div>
                        <div className="text-sm text-gray-500">Mises à jour système et maintenance</div>
                      </div>
                      <Switch
                        checked={notificationSettings.systemNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, systemNotifications: checked })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button>Sauvegarder les paramètres</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
