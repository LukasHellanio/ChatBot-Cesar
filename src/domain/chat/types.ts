export type Sender = 'user' | 'bot'

export type MessageStatus = 'sending' | 'delivered' | 'failed' | 'queued'

export interface ChatMessage {
  id: string
  text: string
  sender: Sender
  createdAt: number
  status?: MessageStatus
}

export type IncomingMessage = Partial<Pick<ChatMessage, 'id' | 'text' | 'sender'>>