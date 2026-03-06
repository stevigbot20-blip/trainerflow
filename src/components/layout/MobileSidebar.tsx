'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  Users, 
  BarChart3, 
  MessageCircle,
  X,
  Menu,
  Plus,
  Search,
  Bell
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Calendar', icon: CalendarIcon, href: '/calendar' },
  { name: 'Clients', icon: Users, href: '/clients' },
  { name: 'Progress', icon: BarChart3, href: '/progress' },
  { name: 'Messaging', icon: MessageCircle, href: '/messaging' },
]

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#1a1f2e]/95 backdrop-blur-xl border-b border-[rgba(255,255,255,0.1)] flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#cbd5e1]" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#cbd5e1] to-[#a78bfa] bg-clip-text text-transparent">
              TrainerFlow
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="w-9 h-9 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-[#a78bfa] rounded-full" />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-[51] transition-opacity duration-300 md:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Drawer */}
      <div
        className={cn(
          "fixed top-0 left-0 h-screen w-72 bg-[#1a1f2e]/98 backdrop-blur-xl border-r border-[rgba(255,255,255,0.1)] z-[52] transform transition-transform duration-300 ease-in-out md:hidden flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="p-6 border-b border-[rgba(255,255,255,0.1)] flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#cbd5e1]" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#cbd5e1] to-[#a78bfa] bg-clip-text text-transparent">
              TrainerFlow
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-[#cbd5e1] uppercase tracking-wider px-4 mb-4">
            Main Menu
          </div>
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative",
                  isActive
                    ? "bg-gradient-to-r from-[#a78bfa]/20 to-[#7c3aed]/20 text-[#cbd5e1]"
                    : "text-[#cbd5e1] hover:bg-[rgba(255,255,255,0.05)] hover:text-[#a78bfa]"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-[#a78bfa] to-[#7c3aed] rounded-r-full" />
                )}
                <item.icon className={cn(
                  "w-5 h-5 transition-all duration-300",
                  isActive ? "text-[#a78bfa]" : "group-hover:text-[#a78bfa]"
                )} />
                <span className="font-medium tracking-wide text-[#cbd5e1]">{item.name}</span>
                {isActive && (
                  <div className="absolute right-4 w-1.5 h-1.5 bg-[#a78bfa] rounded-full shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* User Profile */}
        <div className="p-6 border-t border-[rgba(255,255,255,0.1)]">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(255,255,255,0.05)] transition-all duration-300 cursor-pointer group">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center text-[#cbd5e1] font-bold text-sm shadow-lg shadow-[#a78bfa]/20 group-hover:scale-105 transition-transform duration-300">
                JD
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f111a]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#cbd5e1] truncate">John Doe</p>
              <p className="text-xs text-[#cbd5e1] truncate group-hover:text-[#a78bfa] transition-colors">john@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
