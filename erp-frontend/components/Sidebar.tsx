"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/src/lib/utils"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { fetchMetrics } from "@/src/lib/api"
import {
  LayoutDashboard,
  Package,
  Users,
  FileText,
  X,
  ChevronLeft,
  Settings,
  BarChart3,
  ShoppingCart,
  CreditCard,
  Bell,
  HelpCircle,
} from "lucide-react"

interface Metrics {
  totals: {
    total_products: number
    total_clients: number
    total_orders: number
    total_invoices: number
    total_payments: number
    total_revenue: number
    pending_orders: number
    completed_orders: number
    paid_invoices: number
    pending_invoices: number
  }
}

interface SidebarProps {
  isOpen: boolean
  isCollapsed: boolean
  onClose: () => void
  onToggleCollapse: () => void
}

export default function Sidebar({ isOpen, isCollapsed, onClose, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)

  // Fonction pour récupérer les métriques
  const loadMetrics = async () => {
    try {
      const data = await fetchMetrics()
      setMetrics(data)
    } catch (error) {
      console.error("Erreur lors du chargement des métriques:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMetrics()
    // Actualiser les métriques toutes les 30 secondes
    const interval = setInterval(loadMetrics, 30000)
    return () => clearInterval(interval)
  }, [])

  // Définition de la navigation avec les vraies données
  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      badge: null,
    },
    {
      name: "Produits",
      href: "/produits",
      icon: Package,
      badge: metrics?.totals?.total_products?.toString() || "0",
    },
    {
      name: "Clients",
      href: "/clients",
      icon: Users,
      badge: metrics?.totals?.total_clients?.toString() || "0",
    },
    {
      name: "Factures",
      href: "/factures",
      icon: FileText,
      badge: metrics?.totals?.total_invoices?.toString() || "0",
    },
    {
      name: "Commandes",
      href: "/commandes",
      icon: ShoppingCart,
      badge: metrics?.totals?.total_orders?.toString() || "0",
    },
    {
      name: "Paiements",
      href: "/paiements",
      icon: CreditCard,
      badge: metrics?.totals?.total_payments?.toString() || "0",
    },
    {
      name: "Rapports",
      href: "/rapports",
      icon: BarChart3,
      badge: null,
    },
    {
      name: "Notifications",
      href: "/notifications",
      icon: Bell,
      badge: metrics?.totals?.pending_orders?.toString() || "0",
    },
    {
      name: "Paramètres",
      href: "/parametres",
      icon: Settings,
      badge: null,
    },
    {
      name: "Aide",
      href: "/aide",
      icon: HelpCircle,
      badge: null,
    },
  ]

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-in-out lg:translate-x-0",
          "bg-white dark:bg-gray-900 border-r border-gray-200/50 dark:border-gray-700/50 shadow-xl",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed ? "w-16" : "w-64",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200/50 dark:border-gray-700/50">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ERP Pro
              </h1>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={onToggleCollapse} className="hidden lg:flex p-1.5 h-auto">
              <ChevronLeft className={cn("h-4 w-4 transition-transform", isCollapsed && "rotate-180")} />
            </Button>

            <Button onClick={onClose} variant="ghost" size="sm" className="lg:hidden p-1.5 h-auto">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* User Profile */}
        {!isCollapsed && (
          <div className="p-4 border-b border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">{user?.name?.charAt(0).toUpperCase() || "A"}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Administrateur</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Administrateur</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-hide">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 group relative",
                  isActive
                    ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg shadow-purple-500/25"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white",
                  isCollapsed ? "justify-center" : "justify-start",
                )}
              >
                <item.icon className={cn("h-5 w-5 flex-shrink-0", !isCollapsed && "mr-3")} />
                {!isCollapsed && (
                  <>
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <Badge
                        variant={isActive ? "secondary" : "outline"}
                        className={cn("ml-2 text-xs", isActive && "bg-white/20 text-white border-white/30")}
                      >
                        {loading && item.badge !== "5" ? (
                          <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                          item.badge
                        )}
                      </Badge>
                    )}
                  </>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Notifications */}
        {!isCollapsed && (
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <div className="flex items-center space-x-2">
                <Bell className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">Notifications</span>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100">
                5
              </Badge>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
