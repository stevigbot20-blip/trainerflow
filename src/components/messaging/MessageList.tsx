'use client'

interface Message {
  id: number
  sender: string
  text: string
  timestamp: string
  isRead: boolean
  isSelf: boolean
  avatar: string
}

interface MessageListProps {
  selectedConversation: number | null
}

const messagesMap: Record<number, Message[]> = {
  1: [
    { id: 1, sender: 'Sarah M.', text: 'Hi! Just wanted to say thanks for yesterday\'s session.', timestamp: '10:25 AM', isRead: true, isSelf: false, avatar: 'SM' },
    { id: 2, sender: 'Me', text: 'You\'re welcome, Sarah! How are you feeling after the workout?', timestamp: '10:27 AM', isRead: true, isSelf: true, avatar: 'JD' },
    { id: 3, sender: 'Sarah M.', text: 'Great! Sore but good sore. Really feeling the improvements.', timestamp: '10:28 AM', isRead: true, isSelf: false, avatar: 'SM' },
    { id: 4, sender: 'Me', text: 'That\'s great to hear! Keep up the good work.', timestamp: '10:30 AM', isRead: true, isSelf: true, avatar: 'JD' },
    { id: 5, sender: 'Sarah M.', text: 'Thanks for the great session!', timestamp: '10:30 AM', isRead: false, isSelf: false, avatar: 'SM' },
  ],
  2: [
    { id: 6, sender: 'Me', text: 'Hi John, just checking in. How has your progress been this week?', timestamp: 'Yesterday', isRead: true, isSelf: true, avatar: 'JD' },
    { id: 7, sender: 'John D.', text: 'When is my next appointment?', timestamp: 'Yesterday', isRead: false, isSelf: false, avatar: 'JD' },
  ],
  3: [
    { id: 8, sender: 'Me', text: 'Payment received for March sessions. Thank you!', timestamp: 'Yesterday', isRead: true, isSelf: true, avatar: 'JD' },
    { id: 9, sender: 'Michael R.', text: 'Payment processed successfully', timestamp: 'Yesterday', isRead: true, isSelf: false, avatar: 'MR' },
  ],
  4: [
    { id: 10, sender: 'Me', text: 'Hi Emily, looking forward to our session.', timestamp: 'Mar 1', isRead: true, isSelf: true, avatar: 'JD' },
    { id: 11, sender: 'Emily T.', text: 'I have some questions about the program', timestamp: 'Mar 1', isRead: false, isSelf: false, avatar: 'ET' },
  ],
  5: [
    { id: 12, sender: 'Me', text: 'Available for rescheduling this week.', timestamp: 'Feb 28', isRead: true, isSelf: true, avatar: 'JD' },
    { id: 13, sender: 'David L.', text: 'Can we reschedule?', timestamp: 'Feb 28', isRead: true, isSelf: false, avatar: 'DL' },
  ],
}

export function MessageList({ selectedConversation }: MessageListProps) {
  const messages = selectedConversation ? messagesMap[selectedConversation] : []
  const selected = selectedConversation ? [1,2,3,4,5].find(c => c === selectedConversation) : null

  const clientMap: Record<number, string> = {
    1: 'Sarah M.',
    2: 'John D.',
    3: 'Michael R.',
    4: 'Emily T.',
    5: 'David L.',
  }

  return (
    <div className="flex-1 glass-card rounded-2xl flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#a78bfa]/5">
      {selected ? (
        <>
          {/* Chat Header */}
          <div className="p-6 border-b border-[rgba(255,255,255,0.1)] flex justify-between items-center bg-gradient-to-r from-[#a78bfa]/5 to-[#7c3aed]/5">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-bold text-lg border border-[#a78bfa]/20`}>
                {selectedConversation === 1 ? 'SM' :
                 selectedConversation === 2 ? 'JD' :
                 selectedConversation === 3 ? 'MR' :
                 selectedConversation === 4 ? 'ET' : 'DL'}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#cbd5e1]">
                  {clientMap[selectedConversation!]}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`w-2 h-2 rounded-full ${
                    selectedConversation === 1 ? 'bg-green-500' :
                    selectedConversation === 3 ? 'bg-red-500' : 'bg-[#cbd5e1]'
                  }`} />
                  <span className="text-xs text-[#cbd5e1]">
                    {selectedConversation === 1 ? 'Online' :
                     selectedConversation === 3 ? 'Busy' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </button>
              <button className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
              </button>
              <button className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#0a0a0a]/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isSelf ? 'justify-end' : 'justify-start'} group`}
              >
                <div
                  className={`
                    max-w-[80%] p-5 rounded-2xl relative
                    ${message.isSelf
                      ? 'bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] text-[#cbd5e1] shadow-lg shadow-[#a78bfa]/20 rounded-tr-none'
                      : 'bg-gradient-to-br from-[rgba(255,255,255,0.05)] to-[rgba(255,255,255,0.02)] text-[#cbd5e1] border border-[rgba(255,255,255,0.1)] rounded-tl-none'
                    }
                  `}
                >
                  {/* Avatar bubble for non-self messages */}
                  {!message.isSelf && (
                    <div className={`absolute -left-3 top-3 w-8 h-8 rounded-lg bg-gradient-to-br from-[#a78bfa]/20 to-[#7c3aed]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs border border-[#a78bfa]/20`}>
                      {message.avatar}
                    </div>
                  )}
                  
                  <p className="text-sm leading-relaxed mb-1">{message.text}</p>
                  <p className={`text-xs mt-1 text-right ${
                    message.isSelf 
                      ? 'text-[#cbd5e1]/70' 
                      : 'text-[#cbd5e1]'
                  }`}>
                    {message.timestamp} {message.isRead && message.isSelf ? '✓✓' : '✓'}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-6 border-t border-[rgba(255,255,255,0.1)] bg-gradient-to-r from-[#a78bfa]/5 to-[#7c3aed]/5">
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#cbd5e1] hover:text-[#a78bfa] transition-colors flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 glass-input px-4 py-3 rounded-xl text-[#cbd5e1] focus:ring-2 focus:ring-[#a78bfa] outline-none placeholder-[#cbd5e1]"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] hover:from-[#c4b5fd] hover:to-[#a78bfa] text-[#cbd5e1] rounded-xl font-medium transition-all duration-300 shadow-lg shadow-[#a78bfa]/20 flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#a78bfa]/10 to-[#7c3aed]/10 flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-[#cbd5e1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          </div>
          <h3 className="text-xl font-bold text-[#cbd5e1] mb-2">Select a conversation</h3>
          <p className="text-[#cbd5e1] max-w-xs">Choose a conversation from the sidebar to start messaging</p>
        </div>
      )}
    </div>
  )
}
