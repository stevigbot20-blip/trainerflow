'use client'

import { useState, FormEvent } from 'react'
import { format } from 'date-fns'

interface ProgressModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (entry: NewProgressEntry) => void
}

interface NewProgressEntry {
  clientId: number
  clientName: string
  date: string
  weight: number
  measurements: {
    chest: number
    waist: number
    hips: number
    arms: number
    legs: number
  }
  notes: string
}

export function ProgressModal({ isOpen, onClose, onSave }: ProgressModalProps) {
  const [formData, setFormData] = useState<NewProgressEntry>({
    clientId: 1,
    clientName: 'Sarah Mitchell',
    date: format(new Date(), 'yyyy-MM-dd'),
    weight: 0,
    measurements: {
      chest: 0,
      waist: 0,
      hips: 0,
      arms: 0,
      legs: 0,
    },
    notes: '',
  })

  const clients = [
    { id: 1, name: 'Sarah Mitchell' },
    { id: 2, name: 'John Doe' },
    { id: 3, name: 'Michael Rodriguez' },
    { id: 4, name: 'Emily Thompson' },
    { id: 5, name: 'Jessica Williams' },
  ]

  const [errors, setErrors] = useState<Partial<Record<keyof NewProgressEntry, string>>>({});

  if (!isOpen) return null;

  const handleChange = (field: keyof NewProgressEntry, value: string | number | object) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof NewProgressEntry, string>> = {}
    
    if (!formData.date) {
      newErrors.date = 'Date is required'
    }
    if (formData.weight <= 0) {
      newErrors.weight = 'Weight must be greater than 0'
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
      weight: 0,
      measurements: {
        chest: 0,
        waist: 0,
        hips: 0,
        arms: 0,
        legs: 0,
      },
      notes: '',
    })
    setErrors({})
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      <div className="relative glass-card rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#cbd5e1]">Log Progress</h2>
          <button
            onClick={handleClose}
            className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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
            {errors.date && (
              <p className="text-red-500 text-xs mt-1 ml-1">{errors.date}</p>
            )}
          </div>

          {/* Weight */}
          <div>
            <label className="block text-sm font-medium text-[#cbd5e1] mb-2">
              Weight (lbs) *
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => handleChange('weight', parseFloat(e.target.value) || 0)}
                className="flex-1 glass-input px-4 py-3 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none"
                placeholder="150"
                step="0.1"
                min="0"
              />
              {errors.weight && (
                <p className="text-red-500 text-xs">{errors.weight}</p>
              )}
            </div>
          </div>

          {/* Measurements */}
          <div className="glass-card rounded-xl p-4">
            <h3 className="text-sm font-semibold text-[#a78bfa] uppercase tracking-wider mb-4">Body Measurements (inches)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {(['chest', 'waist', 'hips', 'arms', 'legs'] as const).map((measurement) => (
                <div key={measurement}>
                  <label className="block text-xs font-medium text-[#cbd5e1] mb-2 capitalize">
                    {measurement}
                  </label>
                  <input
                    type="number"
                    value={formData.measurements[measurement]}
                    onChange={(e) => handleChange('measurements', {
                      ...formData.measurements,
                      [measurement]: parseFloat(e.target.value) || 0,
                    })}
                    className="w-full glass-input px-3 py-2 rounded-lg text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none text-sm"
                    placeholder="0"
                    min="0"
                    step="0.1"
                  />
                </div>
              ))}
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
              placeholder="Progress notes, observations..."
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
              Log Progress
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
