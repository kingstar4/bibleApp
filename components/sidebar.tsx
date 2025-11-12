"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, Zap, Home, ChevronLeft, Moon, Sun } from "lucide-react"
import { useState, useEffect } from "react"
import { useTheme } from "@/lib/providers/theme-provider"

interface SidebarProps {
  activeTab: "home" | "search" | "quiz"
  setActiveTab: (tab: "home" | "search" | "quiz") => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = [
    { id: "home" as const, label: "Home", icon: Home },
    { id: "search" as const, label: "Search", icon: BookOpen },
    { id: "quiz" as const, label: "Quiz", icon: Zap },
  ]

  if (!mounted) {
    return null
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <nav
        className="hidden md:flex flex-col w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300"
        style={{ width: collapsed ? "80px" : "256px" }}
      >
        <div className="flex items-center justify-between p-6">
          <div className={`font-bold text-2xl transition-all ${collapsed ? "hidden" : "block"}`}>📖</div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <ChevronLeft size={20} />
          </Button>
        </div>

        <div className="flex-1 px-3 space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <Icon size={20} />
                <span className={`transition-all ${collapsed ? "hidden" : "block"}`}>{item.label}</span>
              </button>
            )
          })}
        </div>

        <div className="p-4 border-t border-sidebar-border flex flex-col gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-full text-sidebar-foreground hover:bg-sidebar-accent justify-center"
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            <span className={`ml-2 transition-all ${collapsed ? "hidden" : "block"}`}>
              {theme === "light" ? "Dark" : "Light"}
            </span>
          </Button>
          <p className={`text-xs text-sidebar-foreground opacity-60 ${collapsed ? "hidden" : "block"}`}>
            <span>Bible Web App v1.0</span>
          </p>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      {isOpen && (
        <nav className="fixed md:hidden inset-0 z-40 flex">
          <div className="w-64 bg-sidebar text-sidebar-foreground shadow-lg slide-in-from-left">
            <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
              <span className="text-2xl font-bold">📖</span>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-sidebar-foreground">
                <ChevronLeft size={20} />
              </Button>
            </div>

            <div className="flex-1 px-3 space-y-3 p-4">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id)
                      setIsOpen(false)
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent"
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="p-4 border-t border-sidebar-border">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="w-full text-sidebar-foreground hover:bg-sidebar-accent justify-start"
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
                <span className="ml-2">Switch to {theme === "light" ? "dark" : "light"} mode</span>
              </Button>
            </div>
          </div>
          <div className="flex-1 bg-black bg-opacity-50" onClick={() => setIsOpen(false)} />
        </nav>
      )}
    </>
  )
}
