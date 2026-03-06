'use client'

interface Client {
  id: number
  name: string
  email: string
  phone: string
  status: 'active' | 'inactive' | 'pending'
  joinedDate: string
  sessionsAttended: number
  avatar: string
}

interface ClientListProps {
  clients: Client[]
  searchTerm: string
  filterStatus: string
}

export function ClientList({ clients, searchTerm, filterStatus }: ClientListProps) {
  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || client.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      {/* Table Header */}
      <div className="border-b border-[rgba(255,255,255,0.1)]">
        <table className="w-full">
          <thead className="bg-[rgba(255,255,255,0.03)]">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">Joined</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">Sessions</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-[#cbd5e1] uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e2332]">
            {filteredClients.map((client) => (
              <tr 
                key={client.id} 
                className="hover:bg-[rgba(255,255,255,0.03)] transition-colors group cursor-pointer"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-bold text-sm border border-[#a78bfa]/20`}>
                      {client.avatar}
                    </div>
                    <div>
                      <p className="text-[#cbd5e1] font-semibold">{client.name}</p>
                      <p className="text-sm text-[#cbd5e1] group-hover:text-[#a78bfa] transition-colors">ID: #{client.id.toString().padStart(4, '0')}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="space-y-1">
                    <p className="text-[#cbd5e1] text-sm">{client.email}</p>
                    <p className="text-[#cbd5e1] text-sm">{client.phone}</p>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                    client.status === 'active' 
                      ? 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-400 border-green-500/20' 
                      : client.status === 'inactive' 
                      ? 'bg-gradient-to-r from-gray-500/10 to-slate-500/10 text-gray-400 border-gray-500/20'
                      : 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    <span className={`w-2 h-2 rounded-full mr-2 ${
                      client.status === 'active' ? 'bg-green-400' 
                      : client.status === 'inactive' ? 'bg-gray-400' 
                      : 'bg-amber-400'
                    }`} />
                    {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <p className="text-[#cbd5e1] text-sm font-medium">{client.joinedDate}</p>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <p className="text-[#cbd5e1] font-medium">{client.sessionsAttended}</p>
                    <div className="w-16 h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] rounded-full" 
                        style={{ width: `${Math.min((client.sessionsAttended / 50) * 100, 100)}%` }} 
                      />
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button className="px-3 py-1.5 text-sm text-[#a78bfa] hover:text-[#7c3aed] hover:bg-[#a78bfa]/10 rounded-lg transition-colors font-medium">
                      Edit
                    </button>
                    <button className="px-3 py-1.5 text-sm text-[#cbd5e1] hover:text-[#cbd5e1] hover:bg-[#cbd5e1]/10 rounded-lg transition-colors">
                      View
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredClients.length === 0 && (
        <div className="py-12 text-center">
          <div className="w-16 h-16 bg-[rgba(255,255,255,0.05)] rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-[#cbd5e1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          </div>
          <p className="text-[#cbd5e1]">No clients found matching your criteria</p>
          <button className="mt-4 px-4 py-2 text-sm text-[#a78bfa] hover:text-[#7c3aed] font-medium">Try adjusting your filters</button>
        </div>
      )}

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)] flex items-center justify-between">
        <span className="text-sm text-[#cbd5e1]">
          Showing {filteredClients.length} of {clients.length} clients
        </span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm text-[#cbd5e1] hover:text-[#a78bfa] rounded-lg hover:bg-[#a78bfa]/10 disabled:opacity-50 disabled:cursor-not-allowed">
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
