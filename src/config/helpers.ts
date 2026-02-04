import type { ChatMessage } from '../domain/chat/types'
import type { SocketStatus } from '../infra/websocket/useChatSocket'
import { CESAR_COLORS } from './theme'

export const createWelcomeMessage = (): ChatMessage => ({
  id: 'welcome',
  text: 'Olá! Pode mandar uma mensagem.',
  sender: 'bot',
  createdAt: Date.now(),
})

export const getConnectionStatusLabel = (
  status: SocketStatus,
  lastError: string | null,
) => {
  if (status === 'open') return 'Conectado'
  if (status === 'connecting') return 'Conectando...'
  if (status === 'error') return lastError ?? 'Erro de conexão'
  return 'Desconectado'
}

export const getConnectionStatusColor = (status: SocketStatus) => {
  if (status === 'open') return CESAR_COLORS.green
  if (status === 'connecting') return CESAR_COLORS.orangeLight
  if (status === 'error') return CESAR_COLORS.red
  return CESAR_COLORS.grayMedium
}
