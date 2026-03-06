'use client'

import { useState } from 'react'

interface StatCardProps {
  title: string
  value: string
  change: string
  isPositive: boolean
  icon: React.ReactNode
  gradient: string
}

function StatCard({ title, value, change, isPositive, icon, gradient }: StatCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#a78bfa]/10 relative overflow-hidden group">
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${gradient} opacity-10 rounded-bl-full transition-all duration-300 group-hover:opacity-20`} />
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-[#cbd5e1] shadow-lg shadow-[#a78bfa]/20`}>
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">{title}</h3>
      </div>
      <div className="flex items-baseline gap-3 mb-2">
        <p className="text-3xl font-bold text-[#cbd5e1]">{value}</p>
        <span className={`text-sm font-medium px-2.5 py-0.5 rounded-full ${
          isPositive 
            ? 'bg-[#a78bfa]/10 text-[#a78bfa] border border-[#a78bfa]/20' 
            : 'bg-red-500/10 text-red-400 border border-red-500/20'
        }`}>
          {isPositive ? '↑' : '↓'} {change}
        </span>
      </div>
      <p className="text-xs text-[#cbd5e1]">Last 30 days</p>
    </div>
  )
}

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Clients"
        value="48"
        change="+12%"
        isPositive={true}
        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
        gradient="from-[#a78bfa] to-[#7c3aed]"
      />
      <StatCard
        title="Active Clients"
        value="32"
        change="+8%"
        isPositive={true}
        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>}
        gradient="from-[#a78bfa]/70 to-[#7c3aed]/70"
      />
      <StatCard
        title="Total Sessions"
        value="156"
        change="+15%"
        isPositive={true}
        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        gradient="from-[#c4b5fd]/50 to-[#a78bfa]/50"
      />
      <StatCard
        title="Revenue"
        value="$12,450"
        change="+22%"
        isPositive={true}
        icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        gradient="from-[#c4b5fd] to-[#a78bfa]"
      />
    </div>
  )
}
