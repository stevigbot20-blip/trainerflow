'use client'

import { useState } from 'react'

export function QuickActions() {
  const actions = [
    { name: 'New Session', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>, color: 'from-[#a78bfa] to-[#7c3aed]', desc: 'Schedule a training session' },
    { name: 'Add Client', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>, color: 'from-[#a78bfa]/70 to-[#7c3aed]/70', desc: 'Add a new client' },
    { name: 'Generate Report', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>, color: 'from-[#c4b5fd]/50 to-[#a78bfa]/50', desc: 'Create performance report' },
    { name: 'Schedule Call', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>, color: 'from-[#c4b5fd] to-[#a78bfa]', desc: 'Book a consultation' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {actions.map((action) => (
        <button 
          key={action.name}
          className="glass-card rounded-xl p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:bg-[rgba(255,255,255,0.08)] hover:scale-[1.02] group cursor-pointer"
        >
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center text-[#cbd5e1] shadow-lg shadow-[#a78bfa]/20 group-hover:scale-110 transition-transform duration-300`}>
            {action.icon}
          </div>
          <div className="text-center">
            <span className="text-sm font-semibold text-[#cbd5e1] group-hover:text-[#a78bfa] transition-colors block mb-1">{action.name}</span>
            <span className="text-xs text-[#cbd5e1]">{action.desc}</span>
          </div>
        </button>
      ))}
    </div>
  )
}
