import { renderHook, act } from '@testing-library/react'
import { useChatSocket } from '../../../src/infra/websocket/useChatSocket'
import { FakeWebSocket } from '../../utils/fakeWebSocket'

describe('useChatSocket', () => {
  it('repassa mensagens recebidas para o callback', () => {
    const onMessage = vi.fn()
    renderHook(() => useChatSocket({ url: 'ws://localhost:8080', onMessage }))

    const socket = FakeWebSocket.instances[0]
    act(() => {
      socket.emitMessage('teste')
    })

    expect(onMessage).toHaveBeenCalledWith('teste')
  })

  it('retorna false ao enviar quando o socket não está aberto', () => {
    const { result } = renderHook(() =>
      useChatSocket({ url: 'ws://localhost:8080', onMessage: () => undefined }),
    )

    const socket = FakeWebSocket.instances[0]
    socket.readyState = FakeWebSocket.CLOSED

    expect(result.current.sendMessage('oi')).toBe(false)
  })
})
