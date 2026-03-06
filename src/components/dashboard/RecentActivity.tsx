'use client'

import { useState } from 'react'

interface ActivityItem {
  id: number
  type: string
  description: string
  time: string
  avatar: string
}

export function RecentActivity() {
  const [activities] = useState<ActivityItem[]>([
    { id: 1, type: 'session', description: 'Session completed with Sarah M.', time: '2 hours ago', avatar: 'SM' },
    { id: 2, type: 'client', description: 'New client: John D.', time: '4 hours ago', avatar: 'JD' },
    { id: 3, type: 'payment', description: 'Payment received from Michael R.', time: '5 hours ago', avatar: 'MR' },
    { id: 4, type: 'note', description: 'Added progress notes for Emily T.', time: '1 day ago', avatar: 'ET' },
    { id: 5, type: 'session', description: 'Session completed with David L.', time: '2 days ago', avatar: 'DL' },
  ])

  return (
    <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold text-[#cbd5e1]">Recent Activity</h3>
        <button className="text-sm text-[#cbd5e1] hover:text-[#a78bfa] transition-colors">
          View All History →
        </button>
      </div>
      
      <div className="space-y-6">
        {activities.map((activity, index) => (
          <div 
            key={activity.id} 
            className="flex items-start gap-4 group transition-all duration-300 hover:bg-[rgba(255,255,255,0.05)] rounded-xl p-3"
          >
            <div className="relative">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-medium text-xs border border-[#a78bfa]/20`}>
                {activity.avatar}
              </div>
              {index < activities.length - 1 && (
                <div className="absolute left-1/2 top-10 -translate-x-1/2 w-0.5 h-full bg-[rgba(255,255,255,0.05)] group-hover:bg-[#a78bfa]/20 transition-colors" />
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-base text-[#cbd5e1] font-medium group-hover:text-[#cbd5e1]/90 transition-colors">
                  {activity.description}
                </p>
                <span className="text-xs text-[#cbd5e1]">{activity.time}</span>
              </div>
              <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-[#cbd5e1] uppercase tracking-wider">
                {activity.type}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between text-sm text-[#cbd5e1]">
          <span>Showing 5 recent activities</span>
          <button className="text-[#a78bfa] hover:text-[#7c3aed] transition-colors">View All →</button>
        </div>
      </div>
    </div>
  )
}
