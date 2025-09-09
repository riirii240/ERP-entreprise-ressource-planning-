"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/contexts/ProfileContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchMetrics } from "@/lib/api";
import { notificationService } from "@/lib/notificationService";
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
} from "lucide-react";

interface Metrics {
  totals: {
    total_products: number;
    total_clients: number;
    total_orders: number;
    total_invoices: number;
    total_payments: number;
    total_revenue: number;
    pending_orders: number;
    completed_orders: number;
    paid_invoices: number;
    pending_invoices: number;
  };
}

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

export default function Sidebar({ isOpen, isCollapsed, onClose, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { profilePicture } = useProfile();
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  // Debug: Log the props
  useEffect(() => {
    console.log("Sidebar props - isOpen:", isOpen, "isCollapsed:", isCollapsed);
  }, [isOpen, isCollapsed]);

  // Fonction pour récupérer les métriques
  const loadMetrics = async () => {
    try {
      const data = await fetchMetrics();
      setMetrics(data);
    } catch (error) {
      console.error("Erreur lors du chargement des métriques:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMetrics();
    // Actualiser les métriques toutes les 30 secondes
    const interval = setInterval(loadMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  // Real-time notification count
  useEffect(() => {
    // Get initial count
    setUnreadNotifications(notificationService.getUnreadCount());

    // Subscribe to real-time updates
    const handleNotificationsUpdate = () => {
      setUnreadNotifications(notificationService.getUnreadCount());
    };

    notificationService.addListener(handleNotificationsUpdate);

    return () => {
      notificationService.removeListener(handleNotificationsUpdate);
    };
  }, []);

  // Définition de la navigation avec les vraies données
  const navigation = [
    {
      name: "Dashboard",
      href: "/",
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
      badge: unreadNotifications > 0 ? unreadNotifications.toString() : null,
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
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      
      {/* Sidebar - Always visible on desktop, toggleable on mobile */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-in-out",
          "bg-gradient-to-b from-white via-blue-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20",
          "border-r border-blue-200/50 dark:border-blue-700/50 shadow-2xl",
          // Mobile: slide in/out
          "lg:translate-x-0", // Always visible on desktop
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0", // Mobile behavior
          // Width based on collapsed state
          isCollapsed ? "w-16" : "w-64",
        )}
      >
        {/* Header avec gradient moderne */}
        <div className="flex items-center justify-between h-20 px-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/30 dark:via-indigo-900/30 dark:to-purple-900/30 border-b border-blue-200/50 dark:border-blue-700/50">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ERP Pro
                </h1>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Administration</p>
              </div>
            </div>
          )}
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onToggleCollapse} 
              className="hidden lg:flex p-2 h-auto hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded-xl transition-all duration-200"
            >
              <ChevronLeft className={cn("h-5 w-5 text-blue-600 dark:text-blue-400 transition-transform", isCollapsed && "rotate-180")} />
            </Button>
            <Button 
              onClick={onClose} 
              variant="ghost" 
              size="sm" 
              className="lg:hidden p-2 h-auto hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded-xl transition-all duration-200"
            >
              <X className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </Button>
          </div>
        </div>

        {/* User Profile avec design moderne */}
        {!isCollapsed && (
          <div className="p-4 border-b border-blue-200/50 dark:border-blue-700/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 dark:from-blue-900/20 dark:to-indigo-900/20">
            <div className="flex items-center space-x-3">
              {profilePicture ? (
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg border-2 border-white dark:border-gray-800">
                  <img 
                    src={profilePicture} 
                    alt="Photo de profil" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">{user?.name?.charAt(0).toUpperCase() || "A"}</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || "Utilisateur"}</p>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium">Connecté</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation avec design moderne */}
        <nav className="flex-1 p-4 space-y-3 overflow-y-auto scrollbar-hide">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center px-4 py-3 text-sm font-medium rounded-2xl transition-all duration-300 group relative overflow-hidden",
                  isActive
                    ? "bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 text-white shadow-xl shadow-blue-500/25 transform scale-105"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:via-indigo-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:via-indigo-900/20 dark:hover:to-purple-900/20 hover:text-blue-700 dark:hover:text-blue-300 hover:shadow-lg hover:scale-102",
                  isCollapsed ? "justify-center" : "justify-start",
                )}
              >
                {/* Effet de brillance au survol */}
                {!isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                )}
                
                <div className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-white/20 text-white" 
                    : "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/40 group-hover:scale-110"
                )}>
                  <item.icon className="h-4 w-4" />
                </div>
                
                {!isCollapsed && (
                  <>
                    <span className="flex-1 ml-3 font-medium">{item.name}</span>
                    {item.badge && (
                      <Badge
                        variant={isActive ? "secondary" : "outline"}
                        className={cn(
                          "ml-2 text-xs font-semibold transition-all duration-200",
                          isActive 
                            ? "bg-white/20 text-white border-white/30 shadow-lg" 
                            : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/40 group-hover:scale-110"
                        )}
                      >
                        {loading && item.badge !== "0" ? (
                          <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                          item.badge
                        )}
                      </Badge>
                    )}
                  </>
                )}
                
                {/* Tooltip pour l'état replié */}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                    {item.name}
                    {item.badge && (
                      <div className="mt-1 text-xs text-blue-100">{item.badge}</div>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}