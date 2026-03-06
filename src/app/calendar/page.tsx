'use client'

import { useState } from 'react'
import { CalendarComponent } from '@/components/calendar/Calendar'
import { CalendarSidebar } from '@/components/calendar/CalendarSidebar'
import { SessionModal } from '@/components/calendar/SessionModal'

interface Session {
  id: number
  clientId: number
  clientName: string
  date: string
  time: string
  duration: number
  notes: string
}

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: 1,
      clientId: 1,
      clientName: 'Sarah Mitchell',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      duration: 60,
      notes: 'Strength training session',
    },
  ])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddSession = (newSession: any) => {
    const session: Session = {
      id: sessions.length + 1,
      ...newSession,
    }
    setSessions([...sessions, session])
    setIsModalOpen(false)
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#cbd5e1]">Calendar</h2>
          <p className="text-[#cbd5e1]">Manage your sessions and appointments</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] text-[#cbd5e1] hover:text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            View
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 hover:shadow-[#a78bfa]/30 hover:-translate-y-0.5 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            New Session
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <CalendarSidebar sessions={sessions} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
        <CalendarComponent sessions={sessions} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
      </div>

      {/* Add Session Modal */}
      <SessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddSession}
      />
    </div>
  )
}
