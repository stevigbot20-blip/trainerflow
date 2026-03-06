'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  Users, 
  BarChart3, 
  MessageCircle,
  LogOut,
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

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-72 bg-[#1a1f2e] border-r border-[rgba(255,255,255,0.1)] hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 backdrop-blur-xl overflow-y-auto">
      {/* Logo */}
      <div className="p-8 border-b border-[rgba(255,255,255,0.1)] shrink-0">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] rounded-xl flex items-center justify-center shadow-lg shadow-[#a78bfa]/20 group-hover:shadow-[#a78bfa]/30 transition-all duration-300 shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#cbd5e1]" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#cbd5e1] to-[#a78bfa] bg-clip-text text-transparent truncate">
              TrainerFlow
            </h1>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 256px)' }}>
        <div className="text-xs font-semibold text-[#cbd5e1] uppercase tracking-wider px-4 mb-4 sticky top-0 bg-[#0f111a] backdrop-blur-xl z-10">
          Main Menu
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
                isActive
                  ? "bg-gradient-to-r from-[#a78bfa]/20 to-[#7c3aed]/20 text-[#cbd5e1]"
                  : "text-[#cbd5e1] hover:bg-[rgba(255,255,255,0.05)] hover:text-[#a78bfa]"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-[#a78bfa] to-[#7c3aed] rounded-r-full" />
              )}
              <item.icon className={cn(
                "w-5 h-5 transition-all duration-300 shrink-0",
                isActive ? "text-[#a78bfa]" : "group-hover:text-[#a78bfa]"
              )} />
              <span className="font-medium tracking-wide truncate text-[#cbd5e1]">{item.name}</span>
              {isActive && (
                <div className="absolute right-4 w-1.5 h-1.5 bg-[#a78bfa] rounded-full shadow-[0_0_8px_rgba(167,139,250,0.8)] shrink-0" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-6 border-t border-[rgba(255,255,255,0.1)] shrink-0">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(255,255,255,0.05)] transition-all duration-300 cursor-pointer group">
          <div className="relative shrink-0">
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
    </aside>
  )
}
