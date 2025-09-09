"use client";

import { useAuth } from "@/contexts/AuthContext"
import { useProfile } from "@/contexts/ProfileContext"
import { useTheme } from "@/contexts/ThemeContext"
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Menu, LogOut, User, Settings, Sun, Moon, Search, Bell, HelpCircle, ChevronLeft, ChevronRight, Minus, Maximize2, X } from "lucide-react";
import { notificationService } from "@/lib/notificationService";

interface NavbarProps {
  // onMenuClick prop removed since menu button is no longer needed
}

export default function Navbar({}: NavbarProps) {
  const { user, logout } = useAuth();
  const { profilePicture } = useProfile();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Get initial count
    setUnreadCount(notificationService.getUnreadCount());

    // Subscribe to real-time updates
    const handleNotificationsUpdate = () => {
      setUnreadCount(notificationService.getUnreadCount());
    };

    notificationService.addListener(handleNotificationsUpdate);

    return () => {
      notificationService.removeListener(handleNotificationsUpdate);
    };
  }, []);

  const handleNotificationsClick = () => {
    router.push('/notifications');
  };

  const handleHelpClick = () => {
    router.push('/aide');
  };

  return (
    <header className="bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/50 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200/50 dark:border-blue-700/50 shadow-lg backdrop-blur-sm">
      <div className="flex items-center justify-between h-20 px-6">
        {/* Left side */}
        <div className="flex items-center space-x-6">
          {/* Title - Only show on mobile or when sidebar is collapsed */}
          <div className="lg:hidden">
            <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">ERP Pro</h1>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle avec design moderne */}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleTheme} 
            className="hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded-xl transition-all duration-200 p-3 group"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-200" />
            ) : (
              <Sun className="h-5 w-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-200" />
            )}
          </Button>
          
          {/* Notifications avec design moderne */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="relative hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded-xl transition-all duration-200 p-3 group"
            onClick={handleNotificationsClick}
          >
            <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-200" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-6 w-6 p-0 text-xs bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 border-2 border-white dark:border-gray-900 shadow-lg animate-pulse">
                {unreadCount > 99 ? '99+' : unreadCount}
              </Badge>
            )}
          </Button>
          
          {/* Help avec design moderne */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded-xl transition-all duration-200 p-3 group"
            onClick={handleHelpClick}
          >
            <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-200" />
          </Button>
          
          {/* User Menu avec design moderne */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-12 w-12 rounded-2xl hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 transition-all duration-200 group p-0"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
                <Avatar className="h-12 w-12 border-2 border-blue-200 dark:border-blue-700 group-hover:border-blue-400 dark:group-hover:border-blue-500 transition-colors duration-200">
                  <AvatarImage src={profilePicture || "/placeholder.svg"} alt={user?.name} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 text-white font-bold text-lg">
                    {user?.name?.charAt(0).toUpperCase() || "A"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-72 p-2" align="end" forceMount>
              <DropdownMenuLabel className="font-normal p-3">
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-3">
                    {profilePicture ? (
                      <div className="w-10 h-10 rounded-full overflow-hidden shadow-lg border-2 border-white dark:border-gray-800">
                        <img 
                          src={profilePicture} 
                          alt="Photo de profil" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">{user?.name?.charAt(0).toUpperCase() || "A"}</span>
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-semibold leading-none text-gray-900 dark:text-white">{user?.name || "Administrateur"}</p>
                      <p className="text-xs leading-none text-gray-500 dark:text-gray-400 mt-1">{user?.email || "admin@erp.com"}</p>
                    </div>
                    <Badge variant="outline" className="text-xs border-blue-200 text-blue-700 dark:border-blue-700 dark:text-blue-300">
                      Admin
                    </Badge>
                  </div>
                  <div className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 h-px opacity-20"></div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-blue-100 dark:bg-blue-800/30" />
              <DropdownMenuItem 
                className="cursor-pointer p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                onClick={() => router.push('/parametres')}
              >
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                  <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium">Profil</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="cursor-pointer p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                onClick={() => router.push('/parametres')}
              >
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                  <Settings className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium">Paramètres</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-blue-100 dark:bg-blue-800/30" />
              <DropdownMenuItem 
                onClick={logout} 
                className="cursor-pointer p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 text-red-600 dark:text-red-400"
              >
                <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center mr-3">
                  <LogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
                </div>
                <span className="font-medium">Déconnexion</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}