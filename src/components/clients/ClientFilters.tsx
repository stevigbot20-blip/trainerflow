'use client'

interface ClientFiltersProps {
  searchTerm: string
  filterStatus: string
  onSearchChange: (term: string) => void
  onStatusChange: (status: string) => void
}

export function ClientFilters({ searchTerm, filterStatus, onSearchChange, onStatusChange }: ClientFiltersProps) {
  return (
    <div className="bg-[#1a1f2e] rounded-lg p-4 border border-[#2d3748] mb-6 flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search clients..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-[#2d3748] border border-[#4a5568] rounded-lg px-4 py-2 text-[#cbd5e1] focus:outline-none focus:border-[#a78bfa] transition-colors"
        />
      </div>
      <div>
        <select
          value={filterStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full bg-[#2d3748] border border-[#4a5568] rounded-lg px-4 py-2 text-[#cbd5e1] focus:outline-none focus:border-[#a78bfa] transition-colors"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="pending">Pending</option>
        </select>
      </div>
    </div>
  )
}
