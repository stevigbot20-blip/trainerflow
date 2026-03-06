'use client'

import { useState } from 'react'
import { ProgressStats } from '@/components/progress/ProgressStats'
import { ProgressChart } from '@/components/progress/ProgressChart'
import { ProgressList } from '@/components/progress/ProgressList'
import { ProgressModal } from '@/components/progress/ProgressModal'

interface ProgressEntry {
  id: number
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

export default function ProgressPage() {
  const [entries, setEntries] = useState<ProgressEntry[]>([
    {
      id: 1,
      clientId: 1,
      clientName: 'Sarah Mitchell',
      date: '2024-03-01',
      weight: 145.5,
      measurements: { chest: 36, waist: 28, hips: 38, arms: 12, legs: 22 },
      notes: 'Great progress! Feeling stronger each week.',
    },
    {
      id: 2,
      clientId: 2,
      clientName: 'John Doe',
      date: '2024-02-28',
      weight: 182.0,
      measurements: { chest: 42, waist: 36, hips: 40, arms: 14, legs: 26 },
      notes: 'Consistent workouts paying off.',
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddProgress = (newEntry: any) => {
    const entry: ProgressEntry = {
      id: entries.length + 1,
      ...newEntry,
    }
    setEntries([...entries, entry])
    setIsModalOpen(false)
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#cbd5e1] mb-2">Progress Tracking</h2>
          <p className="text-[#cbd5e1]">Monitor your clients progress and performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] text-[#cbd5e1] hover:text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 hover:shadow-[#a78bfa]/30 hover:-translate-y-0.5 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            New Entry
          </button>
        </div>
      </div>

      {/* Stats */}
      <ProgressStats />
      
      {/* Chart */}
      <ProgressChart />
      
      {/* Progress List */}
      <ProgressList entries={entries} />
      
      {/* Add Progress Modal */}
      <ProgressModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddProgress}
      />
    </div>
  )
}
