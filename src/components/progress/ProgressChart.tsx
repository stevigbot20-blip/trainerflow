'use client'

import { useState } from 'react'

export function ProgressChart() {
  const [timeRange, setTimeRange] = useState('Last 7 days')

  const sessionData = [
    { day: 'Mon', sessions: 8, duration: 52 },
    { day: 'Tue', sessions: 6, duration: 48 },
    { day: 'Wed', sessions: 10, duration: 55 },
    { day: 'Thu', sessions: 7, duration: 50 },
    { day: 'Fri', sessions: 9, duration: 53 },
    { day: 'Sat', sessions: 4, duration: 45 },
    { day: 'Sun', sessions: 5, duration: 47 },
  ]

  // Calculate max values for scaling
  const maxSessions = Math.max(...sessionData.map(d => d.sessions))
  const maxDuration = Math.max(...sessionData.map(d => d.duration))

  return (
    <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h3 className="text-xl font-bold text-[#cbd5e1]">Weekly Session Overview</h3>
          <p className="text-sm text-[#cbd5e1] mt-1">Performance and engagement metrics</p>
        </div>
        
        <div className="relative">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="glass-input px-4 py-2.5 rounded-xl text-sm text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none appearance-none cursor-pointer min-w-[160px]"
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <svg className="w-4 h-4 text-[#cbd5e1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Custom SVG Chart */}
      <div className="h-64 w-full relative">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 200" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="0" y1="50" x2="400" y2="50" stroke="#2a2a2a" strokeWidth="1" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="#2a2a2a" strokeWidth="1" />
          <line x1="0" y1="150" x2="400" y2="150" stroke="#2a2a2a" strokeWidth="1" />
          
          {/* Sessions Area */}
          <path
            d="M0,200 L57,100 L114,50 L171,83 L228,67 L285,83 L343,133 L400,117 L400,200 L0,200 Z"
            fill="url(#sessionsGradient)"
            fillOpacity="0.6"
            className="transition-all duration-500"
          />
          <path
            d="M57,100 L114,50 L171,83 L228,67 L285,83 L343,133 L400,117"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Duration Area */}
          <path
            d="M0,200 L57,117 L114,125 L171,92 L228,108 L285,100 L343,133 L400,117 L400,200 L0,200 Z"
            fill="url(#durationGradient)"
            fillOpacity="0.6"
            className="transition-all duration-500"
          />
          <path
            d="M57,117 L114,125 L171,92 L228,108 L285,100 L343,133 L400,117"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Data Points - Sessions */}
          <circle cx="57" cy="100" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          <circle cx="114" cy="50" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          <circle cx="171" cy="83" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          <circle cx="228" cy="67" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          <circle cx="285" cy="83" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          <circle cx="343" cy="133" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          <circle cx="400" cy="117" r="4" fill="#a78bfa" className="hover:r-6 transition-all duration-200" />
          
          {/* Data Points - Duration */}
          <circle cx="57" cy="117" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />
          <circle cx="114" cy="125" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />
          <circle cx="171" cy="92" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />
          <circle cx="228" cy="108" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />
          <circle cx="285" cy="100" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />
          <circle cx="343" cy="133" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />
          <circle cx="400" cy="117" r="4" fill="#cbd5e1" className="hover:r-6 transition-all duration-200" />

          {/* Gradient definitions */}
          <defs>
            <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="durationGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>

        {/* X-axis labels */}
        <div className="flex justify-between mt-2">
          {sessionData.map((data, index) => (
            <div key={index} className="text-center">
              <span className="text-xs text-[#cbd5e1] font-medium">{data.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-8 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#a78bfa] shadow-[0_0_8px_rgba(79,209,199,0.6)]" />
          <span className="text-xs text-[#cbd5e1] font-medium">Sessions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#cbd5e1] shadow-[0_0_8px_rgba(203,213,224,0.6)]" />
          <span className="text-xs text-[#cbd5e1] font-medium">Duration (min)</span>
        </div>
      </div>
    </div>
  )
}
