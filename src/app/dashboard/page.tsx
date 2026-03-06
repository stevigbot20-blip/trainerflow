import { DashboardStats } from '@/components/dashboard/DashboardStats'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { QuickActions } from '@/components/dashboard/QuickActions'

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#cbd5e1] mb-2">Dashboard</h2>
          <p className="text-[#cbd5e1]">Welcome back, John! Here is what is happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] text-[#cbd5e1] hover:text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Filters
          </button>
          <button className="px-6 py-2.5 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 hover:shadow-[#a78bfa]/30 hover:-translate-y-0.5 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            New Session
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <DashboardStats />
      
      {/* Quick Actions */}
      <QuickActions />
      
      {/* Recent Activity */}
      <RecentActivity />
    </div>
  )
}
