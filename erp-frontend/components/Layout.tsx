"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Debug: Log the state
  useEffect(() => {
    console.log("Layout mounted - Sidebar open:", sidebarOpen, "Collapsed:", sidebarCollapsed);
  }, [sidebarOpen, sidebarCollapsed]);

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900 overflow-hidden">
      {/* Sidebar - Always visible on desktop, toggleable on mobile */}
      <Sidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      {/* Main content area - Positioned relative to sidebar */}
      <div 
        className={cn(
          "flex-1 flex flex-col transition-all duration-300",
          // Adjust left margin based on sidebar state
          sidebarCollapsed ? "lg:ml-16" : "lg:ml-64"
        )}
      >
        <Navbar />
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
          <div className="w-full animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  );
}