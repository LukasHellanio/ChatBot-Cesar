import { renderHook, act } from '@testing-library/react'
import type { SocketStatus } from '../../../src/infra/websocket/useChatSocket'
import { useChatController } from '../../../src/domain/chat/useChatController'

let mockStatus: SocketStatus = 'open'
let mockSendMessage = vi.fn()

vi.mock('../../../src/infra/websocket/useChatSocket', () => ({
  useChatSocket: () => ({
    status: mockStatus,
    lastError: null,
    sendMessage: mockSendMessage,
  }),
}))

describe('useChatController', () => {
  beforeEach(() => {
    mockStatus = 'open'
    mockSendMessage = vi.fn()
  })

  it('marca mensagem como enviada quando sendMessage retorna true', () => {
    mockSendMessage.mockReturnValue(true)

    const { result } = renderHook(() => useChatController())

    act(() => result.current.actions.setInputValue('Olá'))
    act(() => result.current.actions.handleSend())

    const lastMessage = result.current.state.messages.at(-1)
    expect(lastMessage?.status).toBe('delivered')
  })

  it('marca mensagem como aguardando conexão quando sendMessage retorna false', () => {
    mockSendMessage.mockReturnValue(false)

    const { result } = renderHook(() => useChatController())

    act(() => result.current.actions.setInputValue('Oi'))
    act(() => result.current.actions.handleSend())

    const lastMessage = result.current.state.messages.at(-1)
    expect(lastMessage?.status).toBe('queued')
  })
})
