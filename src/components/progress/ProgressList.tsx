'use client'

import { useState } from 'react'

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

interface ProgressListProps {
  entries: ProgressEntry[]
}

export function ProgressList({ entries }: ProgressListProps) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      {/* Header */}
      <div className="p-6 border-b border-[rgba(255,255,255,0.1)] bg-gradient-to-r from-[#a78bfa]/5 to-[#7c3aed]/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-[#cbd5e1]">Recent Progress Entries</h3>
            <p className="text-sm text-[#cbd5e1] mt-1">Track client progress and achievements</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <select className="glass-input px-4 py-2 rounded-lg text-sm text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none appearance-none cursor-pointer min-w-[120px]">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <select className="glass-input px-4 py-2 rounded-lg text-sm text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none appearance-none cursor-pointer min-w-[120px]">
              <option>All Types</option>
              <option>Strength Training</option>
              <option>Cardio</option>
              <option>Flexibility</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Entries */}
      <div className="divide-y divide-[rgba(255,255,255,0.1)]">
        {entries.map((entry) => (
          <div key={entry.id} className="p-6 hover:bg-[rgba(255,255,255,0.03)] transition-colors group cursor-pointer">
            <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-bold text-sm border border-[#a78bfa]/20`}>
                  {entry.clientName.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-[#cbd5e1] font-semibold text-lg">{entry.clientName}</h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[#cbd5e1]">{entry.date}</span>
                  </div>
                  <p className="text-[#cbd5e1] text-sm leading-relaxed mb-2">{entry.notes}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-3">
                    <div className="text-xs text-[#cbd5e1]">
                      <span className="text-[#a78bfa] font-medium">Weight:</span> {entry.weight}kg
                    </div>
                    <div className="text-xs text-[#cbd5e1]">
                      <span className="text-[#a78bfa] font-medium">Chest:</span> {entry.measurements.chest}cm
                    </div>
                    <div className="text-xs text-[#cbd5e1]">
                      <span className="text-[#a78bfa] font-medium">Waist:</span> {entry.measurements.waist}cm
                    </div>
                    <div className="text-xs text-[#cbd5e1]">
                      <span className="text-[#a78bfa] font-medium">Hips:</span> {entry.measurements.hips}cm
                    </div>
                    <div className="text-xs text-[#cbd5e1]">
                      <span className="text-[#a78bfa] font-medium">Arms:</span> {entry.measurements.arms}cm
                    </div>
                    <div className="text-xs text-[#cbd5e1]">
                      <span className="text-[#a78bfa] font-medium">Legs:</span> {entry.measurements.legs}cm
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button className="px-3 py-1.5 text-sm text-[#a78bfa] hover:text-[#7c3aed] hover:bg-[#a78bfa]/10 rounded-lg transition-colors font-medium">
                  Edit
                </button>
                <button className="px-3 py-1.5 text-sm text-[#cbd5e1] hover:text-[#cbd5e1] hover:bg-[#cbd5e1]/10 rounded-lg transition-colors">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)] flex items-center justify-between">
        <span className="text-sm text-[#cbd5e1]">
          Showing {entries.length} progress entries
        </span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm text-[#cbd5e1] hover:text-[#a78bfa] rounded-lg hover:bg-[#a78bfa]/10 disabled:opacity-50">
            Previous
          </button>
          <button className="px-3 py-1.5 text-sm bg-[rgba(255,255,255,0.05)] text-[#cbd5e1] rounded-lg hover:bg-[rgba(255,255,255,0.08)]">
            1
          </button>
          <button className="px-3 py-1.5 text-sm text-[#cbd5e1] hover:text-[#a78bfa] rounded-lg hover:bg-[#a78bfa]/10">
            2
          </button>
          <button className="px-3 py-1.5 text-sm text-[#cbd5e1] hover:text-[#a78bfa] rounded-lg hover:bg-[#a78bfa]/10">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
