'use client'

import { useState } from 'react'
import { ClientList } from '@/components/clients/ClientList'
import { ClientModal } from '@/components/clients/ClientModal'

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [clients, setClients] = useState([
    { id: 1, name: 'Sarah Mitchell', email: 'sarah@example.com', phone: '(555) 123-4567', status: 'active' as const, joinedDate: '2024-01-15', sessionsAttended: 24, avatar: 'SM' },
    { id: 2, name: 'John Doe', email: 'john@example.com', phone: '(555) 987-6543', status: 'active' as const, joinedDate: '2024-02-20', sessionsAttended: 16, avatar: 'JD' },
    { id: 3, name: 'Michael Rodriguez', email: 'michael@example.com', phone: '(555) 456-7890', status: 'inactive' as const, joinedDate: '2023-11-10', sessionsAttended: 45, avatar: 'MR' },
    { id: 4, name: 'Emily Thompson', email: 'emily@example.com', phone: '(555) 234-5678', status: 'active' as const, joinedDate: '2024-03-05', sessionsAttended: 8, avatar: 'ET' },
    { id: 5, name: 'Jessica Williams', email: 'jessica@example.com', phone: '(555) 345-6789', status: 'pending' as const, joinedDate: '2024-03-01', sessionsAttended: 2, avatar: 'JW' },
    { id: 6, name: 'David Brown', email: 'david@example.com', phone: '(555) 456-7891', status: 'active' as const, joinedDate: '2024-02-28', sessionsAttended: 12, avatar: 'DB' },
  ])

  const handleAddClient = (newClient: any) => {
    const client: any = {
      id: clients.length + 1,
      ...newClient,
      joinedDate: new Date().toISOString().split('T')[0],
      sessionsAttended: newClient.sessionsAttended || 0,
      avatar: newClient.name.substring(0, 2).toUpperCase(),
    }
    setClients([...clients, client])
    setIsModalOpen(false)
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[#cbd5e1] mb-2">Clients</h2>
          <p className="text-[#cbd5e1]">Manage your client relationships and track progress.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2.5 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 hover:shadow-[#a78bfa]/30 hover:-translate-y-0.5 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          + Add Client
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#cbd5e1] group-focus-within:text-[#a78bfa] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <input
              type="text"
              placeholder="Search clients by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full glass-input pl-10 pr-4 py-2.5 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none transition-all placeholder-[#cbd5e1]"
            />
          </div>
          <div className="relative w-full md:w-48">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#cbd5e1] pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full glass-input pl-10 pr-8 py-2.5 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none appearance-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#cbd5e1]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Client List */}
      <ClientList clients={clients} searchTerm={searchTerm} filterStatus={filterStatus} />

      {/* Add Client Modal */}
      <ClientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddClient}
      />
    </div>
  )
}
