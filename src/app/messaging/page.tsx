'use client'

import { useState } from 'react'
import { MessageList } from '@/components/messaging/MessageList'
import { ConversationSidebar } from '@/components/messaging/ConversationSidebar'

export default function MessagingPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1)

  return (
    <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-bold text-[#cbd5e1]">Messages</h2>
          <p className="text-[#cbd5e1]">Connect with your clients and team members</p>
        </div>
        <button className="px-6 py-2.5 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 hover:shadow-[#a78bfa]/30 hover:-translate-y-0.5 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          New Message
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-240px)]">
        <ConversationSidebar
          selectedConversation={selectedConversation}
          onSelectConversation={setSelectedConversation}
        />
        <MessageList selectedConversation={selectedConversation} />
      </div>
    </div>
  )
}
