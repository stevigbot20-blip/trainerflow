'use client'

import { useState } from 'react'
import { format } from 'date-fns'

interface Session {
  id: number
  clientId: number
  clientName: string
  date: string
  time: string
  duration: number
  notes: string
}

export function CalendarSidebar({ sessions, selectedDate, onSelectDate }: { sessions: Session[]; selectedDate: Date | null; onSelectDate: (date: Date | null) => void }) {
  const [selectedClient, setSelectedClient] = useState<number | null>(null)

  const clients = [
    { id: 1, name: 'Sarah Mitchell', avatar: 'SM', sessions: 12, status: 'online' },
    { id: 2, name: 'John Doe', avatar: 'JD', sessions: 8, status: 'offline' },
    { id: 3, name: 'Michael Rodriguez', avatar: 'MR', sessions: 15, status: 'busy' },
    { id: 4, name: 'Emily Thompson', avatar: 'ET', sessions: 6, status: 'online' },
  ]

  // Get sessions for selected date
  const daySessions = selectedDate 
    ? sessions.filter(s => format(new Date(s.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd'))
    : []

  return (
    <div className="w-full md:w-72 space-y-6">
      {/* Schedule Card */}
      <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-[#cbd5e1]">Schedule</h3>
          <span className="px-2 py-1 rounded-lg bg-[#a78bfa]/10 text-[#a78bfa] text-xs font-medium">
            {format(selectedDate || new Date(), 'MMM dd')}
          </span>
        </div>
        
        <div className="space-y-3">
          {daySessions.length > 0 ? (
            daySessions.map((session) => (
              <div 
                key={session.id}
                className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-[#a78bfa]/5 to-[#7c3aed]/5 hover:from-[#a78bfa]/10 hover:to-[#7c3aed]/10 transition-all duration-300 cursor-pointer border border-[#a78bfa]/10 hover:border-[#a78bfa]/20 group"
              >
                <div className="w-10 text-center flex-shrink-0">
                  <p className="text-[#cbd5e1] font-medium text-sm">{session.time}</p>
                  <p className="text-xs text-[#cbd5e1]">{session.duration} min</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#cbd5e1] font-medium truncate group-hover:text-[#a78bfa] transition-colors">{session.clientName}</p>
                  <p className="text-xs text-[#cbd5e1] truncate">{session.notes}</p>
                </div>
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-medium text-xs border border-[#a78bfa]/20`}>
                  {session.clientName.substring(0, 2)}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6">
              <p className="text-[#cbd5e1] text-sm">No sessions scheduled</p>
            </div>
          )}
        </div>

        <button className="w-full mt-4 py-2.5 rounded-xl border border-dashed border-[#cbd5e1] text-[#cbd5e1] hover:text-[#a78bfa] hover:border-[#a78bfa] hover:bg-[#a78bfa]/5 transition-all duration-300 text-sm font-medium flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add Session
        </button>
      </div>

      {/* Quick Clients List */}
      <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
        <h3 className="text-lg font-bold text-[#cbd5e1] mb-4">Quick Access</h3>
        
        <div className="space-y-2">
          {clients.map((client) => (
            <div
              key={client.id}
              onClick={() => setSelectedClient(client.id)}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                selectedClient === client.id 
                  ? 'bg-gradient-to-r from-[#a78bfa]/20 to-[#7c3aed]/20 border border-[#a78bfa]/30' 
                  : 'hover:bg-[#a78bfa]/5 border border-transparent'
              }`}
            >
              <div className="relative">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-medium text-sm border border-[#a78bfa]/20`}>
                  {client.avatar}
                </div>
                <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#0a0a0a] ${
                  client.status === 'online' ? 'bg-green-500' :
                  client.status === 'busy' ? 'bg-red-500' :
                  'bg-[#cbd5e1]'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[#cbd5e1] text-sm font-medium truncate">{client.name}</p>
                <p className="text-xs text-[#cbd5e1]">{client.sessions} sessions</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
