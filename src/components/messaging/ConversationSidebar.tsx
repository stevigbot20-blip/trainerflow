'use client'

import { useState } from 'react'

interface Conversation {
  id: number
  client: string
  avatar: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  status: 'online' | 'offline' | 'busy'
}

const conversations: Conversation[] = [
  { id: 1, client: 'Sarah M.', avatar: 'SM', lastMessage: 'Thanks for the great session!', lastMessageTime: '10:30 AM', unreadCount: 2, status: 'online' },
  { id: 2, client: 'John D.', avatar: 'JD', lastMessage: 'When is my next appointment?', lastMessageTime: 'Yesterday', unreadCount: 0, status: 'offline' },
  { id: 3, client: 'Michael R.', avatar: 'MR', lastMessage: 'Payment processed successfully', lastMessageTime: 'Yesterday', unreadCount: 0, status: 'busy' },
  { id: 4, client: 'Emily T.', avatar: 'ET', lastMessage: 'I have some questions about the program', lastMessageTime: 'Mar 1', unreadCount: 1, status: 'online' },
  { id: 5, client: 'David L.', avatar: 'DL', lastMessage: 'Can we reschedule?', lastMessageTime: 'Feb 28', unreadCount: 0, status: 'offline' },
]

interface ConversationSidebarProps {
  selectedConversation: number | null
  onSelectConversation: (id: number | null) => void
}

export function ConversationSidebar({ selectedConversation, onSelectConversation }: ConversationSidebarProps) {
  return (
    <div className="w-full md:w-80 glass-card rounded-2xl flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      {/* Header */}
      <div className="p-6 border-b border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#cbd5e1]">Messages</h2>
          <button className="w-8 h-8 rounded-xl bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>
        </div>
        <button className="w-full px-4 py-2.5 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          + New Message
        </button>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => onSelectConversation(conversation.id)}
            className={`
              p-5 cursor-pointer transition-all duration-300 border-l-4 relative overflow-hidden
              ${selectedConversation === conversation.id
                ? 'bg-gradient-to-r from-[#a78bfa]/20 to-[#7c3aed]/20 border-[#a78bfa]'
                : 'hover:bg-[rgba(255,255,255,0.05)] border-transparent'
              }
            `}
          >
            {/* Unread badge background */}
            {conversation.unreadCount > 0 && (
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#a78bfa] to-[#7c3aed]" />
            )}

            <div className="flex items-start gap-3">
              <div className="relative flex-shrink-0">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-bold text-sm border border-[#a78bfa]/20`}>
                  {conversation.avatar}
                </div>
                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0a0a0a] ${
                  conversation.status === 'online' ? 'bg-green-500' :
                  conversation.status === 'busy' ? 'bg-red-500' :
                  'bg-[#cbd5e1]'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <p className={`font-semibold truncate ${selectedConversation === conversation.id ? 'text-[#cbd5e1]' : 'text-[#cbd5e1] group-hover:text-[#cbd5e1]'}`}>
                    {conversation.client}
                  </p>
                  <span className={`text-xs flex-shrink-0 ${selectedConversation === conversation.id ? 'text-[#cbd5e1]' : 'text-[#cbd5e1]'}`}>
                    {conversation.lastMessageTime}
                  </span>
                </div>
                <p className={`text-sm truncate ${selectedConversation === conversation.id ? 'text-[#cbd5e1]' : 'text-[#cbd5e1]'}`}>
                  {conversation.lastMessage}
                </p>
              </div>
            </div>
            {conversation.unreadCount > 0 && (
              <div className="mt-3 flex items-center">
                <span className="px-2 py-1 rounded text-xs bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-[#cbd5e1] shadow-sm">
                  {conversation.unreadCount} new
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
