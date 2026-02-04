import { useCallback, useEffect, useRef, useState } from 'react'

export type SocketStatus = 'connecting' | 'open' | 'closed' | 'error'

interface UseChatSocketOptions {
  url: string
  onMessage: (data: string) => void
}

interface UseChatSocketResult {
  status: SocketStatus
  lastError: string | null
  sendMessage: (message: string) => boolean
}

export function useChatSocket({ url, onMessage }: UseChatSocketOptions): UseChatSocketResult {
  const socketRef = useRef<WebSocket | null>(null)
  const onMessageRef = useRef(onMessage)
  const reconnectAttemptRef = useRef(0)
  const reconnectTimeoutRef = useRef<number | null>(null)
  const [status, setStatus] = useState<SocketStatus>('connecting')
  const [lastError, setLastError] = useState<string | null>(null)

  useEffect(() => {
    onMessageRef.current = onMessage
  }, [onMessage])

  useEffect(() => {
    let isActive = true

    const clearReconnectTimer = () => {
      if (reconnectTimeoutRef.current) {
        window.clearTimeout(reconnectTimeoutRef.current)
        reconnectTimeoutRef.current = null
      }
    }

    const scheduleReconnect = () => {
      if (!isActive || reconnectTimeoutRef.current) return
      reconnectAttemptRef.current += 1
      const delay = Math.min(500 * 2 ** (reconnectAttemptRef.current - 1), 5000)
      setStatus('connecting')
      setLastError('Reconectando...')
      reconnectTimeoutRef.current = window.setTimeout(() => {
        reconnectTimeoutRef.current = null
        connect()
      }, delay)
    }

    const connect = () => {
      if (!isActive || socketRef.current) return

      const socket = new WebSocket(url)
      socketRef.current = socket
      setStatus('connecting')

      socket.onopen = () => {
        if (!isActive) return
        reconnectAttemptRef.current = 0
        setStatus('open')
        setLastError(null)
      }

      socket.onmessage = (event) => {
        if (!isActive || typeof event.data !== 'string') return
        onMessageRef.current(event.data)
      }

      socket.onerror = () => {
        if (!isActive) return
        setStatus('error')
        setLastError('Falha na conexão com o servidor.')
      socket.close()
      socketRef.current = null
        scheduleReconnect()
      }

      socket.onclose = () => {
        if (!isActive) return
        socketRef.current = null
        setStatus('closed')
        scheduleReconnect()
      }
    }

    connect()

    return () => {
      isActive = false
      clearReconnectTimer()
      if (socketRef.current) {
        socketRef.current.close()
        socketRef.current = null
      }
    }
  }, [url])

  const sendMessage = useCallback((message: string) => {
    if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      return false
    }
    socketRef.current.send(message)
    return true
  }, [])

  return { status, lastError, sendMessage }
}
