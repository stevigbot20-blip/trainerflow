'use client'

import { useState } from 'react'
import { format, getDaysInMonth, startOfMonth, parseISO, addDays, isSameDay } from 'date-fns'

interface Session {
  id: number
  clientId: number
  clientName: string
  date: string
  time: string
  duration: number
  notes: string
}

interface Day {
  date: Date
  isCurrentMonth: boolean
  isSelected: boolean
  hasSession: boolean
}

export function CalendarComponent({ sessions, selectedDate, onSelectDate }: { sessions: Session[]; selectedDate: Date | null; onSelectDate?: (date: Date | null) => void }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const daysInMonth = getDaysInMonth(currentMonth)
  const monthStart = startOfMonth(currentMonth)
  
  const days: Day[] = []
  
  // Fill previous month
  const startDayOfWeek = monthStart.getDay()
  for (let i = 0; i < startDayOfWeek; i++) {
    const prevDate = new Date(currentMonth)
    prevDate.setDate(0)
    days.push({
      date: prevDate,
      isCurrentMonth: false,
      isSelected: false,
      hasSession: sessions.some(s => isSameDay(new Date(s.date), prevDate)),
    })
  }
  
  // Fill current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentMonth)
    date.setDate(day)
    days.push({
      date,
      isCurrentMonth: true,
      isSelected: selectedDate?.toDateString() === date.toDateString(),
      hasSession: sessions.some(s => isSameDay(new Date(s.date), date)),
    })
  }
  
  // Fill next month
  const remainingCells = 42 - days.length
  for (let i = 1; i <= remainingCells; i++) {
    const nextDate = new Date(currentMonth)
    nextDate.setDate(daysInMonth + i)
    days.push({
      date: nextDate,
      isCurrentMonth: false,
      isSelected: false,
      hasSession: sessions.some(s => isSameDay(new Date(s.date), nextDate)),
    })
  }

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const handleMonthChange = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentMonth)
    newDate.setMonth(newDate.getMonth() + (direction === 'prev' ? -1 : 1))
    setCurrentMonth(newDate)
  }

  const handleDateSelect = (day: Day) => {
    if (day.isCurrentMonth && onSelectDate) {
      onSelectDate(day.date)
    }
  }

  // Get sessions for selected date
  const selectedDateSessions = selectedDate ? sessions.filter(s => isSameDay(new Date(s.date), selectedDate)) : []

  return (
    <div className="glass-card rounded-2xl p-8 flex-1 transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-[#cbd5e1]">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleMonthChange('prev')}
            className="w-10 h-10 rounded-xl glass-input flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] hover:bg-[#a78bfa]/10 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={() => setCurrentMonth(new Date())}
            className="px-4 py-2 rounded-xl glass-input text-sm font-medium text-[#cbd5e1] hover:text-[#a78bfa] hover:bg-[#a78bfa]/10 transition-all"
          >
            Today
          </button>
          <button
            onClick={() => handleMonthChange('next')}
            className="w-10 h-10 rounded-xl glass-input flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] hover:bg-[#a78bfa]/10 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {weekdays.map((day) => (
          <div key={day} className="text-center text-sm font-medium text-[#cbd5e1]/80 uppercase tracking-wider py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => (
          <div
            key={index}
            onClick={() => handleDateSelect(day)}
            className={`
              aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative
              ${day.isCurrentMonth 
                ? 'text-[#cbd5e1] hover:bg-[#a78bfa]/10 hover:scale-105 hover:shadow-lg hover:shadow-[#a78bfa]/20' 
                : 'text-[#cbd5e1] opacity-50 hover:text-[#cbd5e1]'
              }
              ${day.isSelected 
                ? 'bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] text-white shadow-lg shadow-[#a78bfa]/30 scale-105' 
                : 'bg-[#1e2332]'
              }
            `}
          >
            <span className={`text-sm font-medium ${day.isSelected ? 'font-bold' : ''}`}>
              {day.date.getDate()}
            </span>
            {day.hasSession && (
              <div className={`absolute bottom-2 w-1.5 h-1.5 rounded-full ${
                day.isSelected 
                  ? 'bg-white' 
                  : day.isCurrentMonth 
                  ? 'bg-[#a78bfa]' 
                  : 'bg-[#cbd5e1]'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Selected Date Sessions */}
      {selectedDate && (
        <div className="mt-6 pt-6 border-t border-[#1e2332]">
          <h3 className="text-sm font-semibold text-[#a78bfa] uppercase tracking-wider mb-3">
            Sessions on {format(selectedDate, 'MMMM d, yyyy')}
          </h3>
          <div className="space-y-2">
            {selectedDateSessions.length > 0 ? (
              selectedDateSessions.map((session) => (
                <div key={session.id} className="glass-card rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-bold text-sm">
                      {session.clientName.substring(0, 2)}
                    </div>
                    <div>
                      <p className="text-[#cbd5e1] font-medium">{session.clientName}</p>
                      <p className="text-sm text-[#cbd5e1]">{session.time} • {session.duration} min</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs bg-[#1e2332] text-[#cbd5e1]">
                    {session.notes || 'Session'}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-[#cbd5e1] text-sm">No sessions scheduled for this date</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-8 mt-8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#a78bfa]" />
          <span className="text-xs text-[#cbd5e1]">Has session</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#1e293b] border border-[#a78bfa]/50" />
          <span className="text-xs text-[#cbd5e1]">No session</span>
        </div>
      </div>
    </div>
  )
}
