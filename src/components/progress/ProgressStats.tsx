'use client'

interface StatCardProps {
  title: string
  value: string
  unit: string
  progress: number
  gradient: string
}

function StatCard({ title, value, unit, progress, gradient }: StatCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
      <h3 className="text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider mb-4">{title}</h3>
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-4xl font-bold text-[#cbd5e1]">{value}</span>
        <span className="text-base text-[#cbd5e1]">{unit}</span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-[rgba(255,255,255,0.05)] rounded-full h-3 overflow-hidden relative">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${gradient} shadow-lg transition-all duration-1000 ease-out relative`}
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#cbd5e1]/20 to-transparent" />
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-2">
        <p className="text-xs text-[#cbd5e1]">{progress}% of goal reached</p>
        <span className="text-xs font-medium text-[#a78bfa]">{progress > 100 ? 'Over goal!' : `${100 - progress}% remaining`}</span>
      </div>
    </div>
  )
}

export function ProgressStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatCard
        title="Total Sessions"
        value="48"
        unit="sessions"
        progress={80}
        gradient="from-[#a78bfa] to-[#7c3aed]"
      />
      <StatCard
        title="Avg Session Duration"
        value="52"
        unit="min"
        progress={65}
        gradient="from-[#a78bfa]/70 to-[#7c3aed]/70"
      />
      <StatCard
        title="Client Retention"
        value="92"
        unit="%"
        progress={92}
        gradient="from-[#c4b5fd]/50 to-[#a78bfa]/50"
      />
    </div>
  )
}
