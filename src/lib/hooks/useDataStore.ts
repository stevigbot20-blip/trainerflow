import { useLocalStorage } from './useLocalStorage'

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  status: 'active' | 'inactive' | 'pending'
  joinedDate: string
  avatar: string
}

export interface Session {
  id: string
  clientId: string
  date: string
  duration: number
  type: string
  notes: string
}

export interface Message {
  id: string
  senderId: string
  recipientId: string
  text: string
  timestamp: string
  isRead: boolean
}

export function useClients() {
  const [clients, setClients] = useLocalStorage<Client[]>('trainerflow_clients', [
    {
      id: 'c1',
      name: 'Sarah Mitchell',
      email: 'sarah@example.com',
      phone: '(555) 123-4567',
      status: 'active',
      joinedDate: '2024-01-15',
      avatar: 'SM',
    },
    {
      id: 'c2',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '(555) 987-6543',
      status: 'active',
      joinedDate: '2024-02-20',
      avatar: 'JD',
    },
    {
      id: 'c3',
      name: 'Michael Rodriguez',
      email: 'michael@example.com',
      phone: '(555) 456-7890',
      status: 'inactive',
      joinedDate: '2023-11-10',
      avatar: 'MR',
    },
    {
      id: 'c4',
      name: 'Emily Thompson',
      email: 'emily@example.com',
      phone: '(555) 234-5678',
      status: 'active',
      joinedDate: '2024-03-05',
      avatar: 'ET',
    },
  ])

  const addClient = (client: Omit<Client, 'id' | 'joinedDate'>) => {
    const newClient: Client = {
      ...client,
      id: Date.now().toString(),
      joinedDate: new Date().toISOString().split('T')[0],
    }
    setClients([...clients, newClient])
    return newClient
  }

  const updateClient = (id: string, updates: Partial<Client>) => {
    setClients(clients.map(c => c.id === id ? { ...c, ...updates } : c))
  }

  const deleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id))
  }

  return { clients, addClient, updateClient, deleteClient }
}

export function useSessions() {
  const [sessions, setSessions] = useLocalStorage<Session[]>('trainerflow_sessions', [
    {
      id: 's1',
      clientId: 'c1',
      date: '2024-03-03',
      duration: 60,
      type: 'Strength Training',
      notes: 'Focus on lower body, increased weights',
    },
    {
      id: 's2',
      clientId: 'c2',
      date: '2024-03-02',
      duration: 45,
      type: 'Cardio & Core',
      notes: 'HIIT session, good progress',
    },
    {
      id: 's3',
      clientId: 'c3',
      date: '2024-03-01',
      duration: 75,
      type: 'Flexibility',
      notes: 'Yoga session, improved flexibility',
    },
  ])

  const addSession = (session: Omit<Session, 'id'>) => {
    const newSession: Session = {
      ...session,
      id: Date.now().toString(),
    }
    setSessions([...sessions, newSession])
    return newSession
  }

  return { sessions, addSession }
}

export function useMessages() {
  const [messages, setMessages] = useLocalStorage<Message[]>('trainerflow_messages', [
    {
      id: 'm1',
      senderId: 'u1',
      recipientId: 'c1',
      text: 'Hi! Just wanted to say thanks for yesterday\'s session.',
      timestamp: '2024-03-03T10:25:00',
      isRead: true,
    },
    {
      id: 'm2',
      senderId: 'c1',
      recipientId: 'u1',
      text: 'You\'re welcome, Sarah! How are you feeling after the workout?',
      timestamp: '2024-03-03T10:27:00',
      isRead: true,
    },
    {
      id: 'm3',
      senderId: 'u1',
      recipientId: 'c2',
      text: 'When is my next appointment?',
      timestamp: '2024-03-02T14:30:00',
      isRead: false,
    },
  ])

  const addMessage = (message: Omit<Message, 'id' | 'timestamp' | 'isRead'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      isRead: false,
    }
    setMessages([...messages, newMessage])
    return newMessage
  }

  return { messages, addMessage }
}
