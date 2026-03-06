'use client'

import { useState, FormEvent } from 'react'
import { format, addDays } from 'date-fns'

interface SessionModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (session: NewSession) => void
}

interface NewSession {
  clientId: number
  clientName: string
  date: string
  time: string
  duration: number
  notes: string
}

export function SessionModal({ isOpen, onClose, onSave }: SessionModalProps) {
  const [formData, setFormData] = useState<NewSession>({
    clientId: 1,
    clientName: 'Sarah Mitchell',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '09:00',
    duration: 60,
    notes: '',
  })

  const clients = [
    { id: 1, name: 'Sarah Mitchell' },
    { id: 2, name: 'John Doe' },
    { id: 3, name: 'Michael Rodriguez' },
    { id: 4, name: 'Emily Thompson' },
    { id: 5, name: 'Jessica Williams' },
  ]

  const [errors, setErrors] = useState<Partial<Record<keyof NewSession, string>>>({})

  if (!isOpen) return null

  const handleChange = (field: keyof NewSession, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof NewSession, string>> = {}
    
    if (!formData.time) {
      newErrors.time = 'Time is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSave(formData)
      handleClose()
    }
  }

  const handleClose = () => {
    setFormData({
      clientId: 1,
      clientName: 'Sarah Mitchell',
      date: format(new Date(), 'yyyy-MM-dd'),
      time: '09:00',
      duration: 60,
      notes: '',
    })
    setErrors({})
    onClose()
  }

  const timeSlots = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ]

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      <div className="relative glass-card rounded-2xl p-6 w-full max-w-lg animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#cbd5e1]">Schedule Session</h2>
          <button
            onClick={handleClose}
            className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Client Selection */}
          <div>
            <label className="block text-sm font-medium text-[#cbd5e1] mb-2">
              Select Client *
            </label>
            <div className="relative">
              <select
                value={formData.clientId}
                onChange={(e) => {
                  const clientId = parseInt(e.target.value)
                  const client = clients.find(c => c.id === clientId)
                  if (client) {
                    handleChange('clientId', clientId)
                    handleChange('clientName', client.name)
                  }
                }}
                className="w-full glass-input pl-4 pr-10 py-3 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none appearance-none cursor-pointer"
              >
                {clients.map(client => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#cbd5e1]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-[#cbd5e1] mb-2">
              Date *
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full glass-input px-4 py-3 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none"
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm font-medium text-[#cbd5e1] mb-2">
              Time *
            </label>
            <div className="grid grid-cols-5 gap-2">
              {timeSlots.map(time => (
                <div
                  key={time}
                  onClick={() => handleChange('time', time)}
                  className={`
                    cursor-pointer rounded-lg py-2 text-center text-sm transition-all duration-200 border
                    ${formData.time === time
                      ? 'bg-gradient-to-r from-[#a78bfa]/20 to-[#7c3aed]/20 border-[#a78bfa] text-[#cbd5e1] font-medium'
                      : 'glass-input border-[rgba(255,255,255,0.05)] text-[#cbd5e1] hover:border-[#a78bfa]/30'
                    }
                  `}
                >
                  {time}
                </div>
              ))}
            </div>
            {errors.time && (
              <p className="text-red-500 text-xs mt-1 ml-1">{errors.time}</p>
            )}
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-[#cbd5e1] mb-2">
              Duration (minutes)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => handleChange('duration', parseInt(e.target.value) || 60)}
                className="flex-1 glass-input px-4 py-3 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none"
                min="15"
                step="15"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleChange('duration', Math.max(15, formData.duration - 15))}
                  className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-[#cbd5e1] hover:bg-[#a78bfa]/20 transition-colors"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('duration', formData.duration + 15)}
                  className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-[#cbd5e1] hover:bg-[#a78bfa]/20 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-[#cbd5e1] mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full glass-input px-4 py-3 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none placeholder-[#cbd5e1] h-24 resize-none"
              placeholder="Session notes..."
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-6 py-3 rounded-xl border border-[rgba(255,255,255,0.1)] text-[#cbd5e1] hover:text-[#cbd5e1] hover:bg-[rgba(255,255,255,0.05)] transition-all duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-200 shadow-lg shadow-[#a78bfa]/20 hover:shadow-[#a78bfa]/30 hover:-translate-y-0.5"
            >
              Schedule Session
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
