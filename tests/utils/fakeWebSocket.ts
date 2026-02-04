import { vi } from 'vitest'

type MessageEventLike = { data: string }

export class FakeWebSocket {
  static instances: FakeWebSocket[] = []
  static OPEN = 1
  static CLOSED = 3

  readyState = FakeWebSocket.OPEN
  url: string
  onopen: (() => void) | null = null
  onmessage: ((event: MessageEventLike) => void) | null = null
  onerror: (() => void) | null = null
  onclose: (() => void) | null = null

  send = vi.fn()
  close = vi.fn(() => {
    this.readyState = FakeWebSocket.CLOSED
    this.onclose?.()
  })

  constructor(url: string) {
    this.url = url
    FakeWebSocket.instances.push(this)
    setTimeout(() => {
      this.onopen?.()
    }, 0)
  }

  emitMessage(data: string) {
    this.onmessage?.({ data })
  }

  emitError() {
    this.onerror?.()
  }
}

export function installFakeWebSocket() {
  globalThis.WebSocket = FakeWebSocket as unknown as typeof WebSocket
}

export function resetFakeWebSocket() {
  FakeWebSocket.instances = []
}
