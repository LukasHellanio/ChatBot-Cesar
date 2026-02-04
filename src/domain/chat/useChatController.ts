import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ChatMessage, IncomingMessage } from './types'
import { useChatSocket } from '../../infra/websocket/useChatSocket'
import {
  SOCKET_URL,
  createWelcomeMessage,
  getConnectionStatusColor,
  getConnectionStatusLabel,
} from '../../config/chat'

export interface ChatControllerState {
  messages: ChatMessage[]
  inputValue: string
  statusLabel: string
  statusColor: string
  showTyping: boolean
  canSend: boolean
  listRef: React.RefObject<HTMLUListElement | null>
  inputRef: React.RefObject<HTMLInputElement | null>
}

export interface ChatControllerActions {
  setInputValue: (value: string) => void
  handleSend: () => void
  handleListScroll: () => void
  resetDraft: () => void
}

export function useChatController(): {
  state: ChatControllerState
  actions: ChatControllerActions
} {
  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()])
  const [inputValue, setInputValue] = useState('')
  const [pendingCount, setPendingCount] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)
  const isAtBottomRef = useRef(true)
  const inputRef = useRef<HTMLInputElement>(null)
  const queuedMessagesRef = useRef<Map<string, string>>(new Map())

  const handleIncomingMessage = useCallback((data: string) => {
    try {
      const parsed = JSON.parse(data) as IncomingMessage
      if (parsed?.text) {
        setMessages((prev) => [
          ...prev,
          {
            id: String(parsed.id ?? Date.now()),
            text: parsed.text ?? '',
            sender: 'bot',
            createdAt: Date.now(),
          },
        ])
        setPendingCount((prev) => Math.max(prev - 1, 0))
        return
      }
    } catch (error) {
      console.warn('Mensagem inválida recebida do socket:', error)
    }
  }, [])

  const { status, lastError, sendMessage } = useChatSocket({
    url: SOCKET_URL,
    onMessage: handleIncomingMessage,
  })

  const trimmedInput = inputValue.trim()
  const canSend = trimmedInput.length > 0
  const statusLabel = useMemo(
    () => getConnectionStatusLabel(status, lastError),
    [lastError, status],
  )
  const statusColor = useMemo(() => getConnectionStatusColor(status), [status])

  const handleSend = useCallback(() => {
    if (!trimmedInput) return

    const messageId = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    const newMessage: ChatMessage = {
      id: messageId,
      text: trimmedInput,
      sender: 'user',
      createdAt: Date.now(),
      status: 'sending',
    }

    setMessages((prev) => [...prev, newMessage])
    setInputValue('')

    if (sendMessage(trimmedInput)) {
      setPendingCount((prev) => prev + 1)
      setMessages((prev) =>
        prev.map((message) =>
          message.id === messageId ? { ...message, status: 'delivered' } : message,
        ),
      )
    } else {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === messageId ? { ...message, status: 'queued' } : message,
        ),
      )
      queuedMessagesRef.current.set(messageId, trimmedInput)
    }
    inputRef.current?.focus()
  }, [sendMessage, trimmedInput])

  const showTyping = pendingCount > 0 && status !== 'error'

  const handleListScroll = useCallback(() => {
    if (!listRef.current) return
    const { scrollTop, scrollHeight, clientHeight } = listRef.current
    const distanceToBottom = scrollHeight - scrollTop - clientHeight
    isAtBottomRef.current = distanceToBottom < 48
  }, [])

  useEffect(() => {
    if (!listRef.current || !isAtBottomRef.current) return
    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages.length])

  useEffect(() => {
    if (status !== 'open') {
      setPendingCount(0)
      setMessages((prev) =>
        prev.map((message) => {
          if (message.status === 'sending') {
            queuedMessagesRef.current.set(message.id, message.text)
            return { ...message, status: 'queued' }
          }
          return message
        }),
      )
    }
  }, [status])

  useEffect(() => {
    if (status !== 'open' || queuedMessagesRef.current.size === 0) return

    const queued = Array.from(queuedMessagesRef.current.entries())
    queuedMessagesRef.current.clear()
    const queuedIds = new Set(queued.map(([id]) => id))

    setMessages((prev) =>
      prev.map((message) =>
        queuedIds.has(message.id) ? { ...message, status: 'sending' } : message,
      ),
    )

    queued.forEach(([id, text]) => {
      if (sendMessage(text)) {
        setPendingCount((prev) => prev + 1)
        setMessages((prev) =>
          prev.map((message) =>
            message.id === id ? { ...message, status: 'delivered' } : message,
          ),
        )
      } else {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === id ? { ...message, status: 'failed' } : message,
          ),
        )
      }
    })
  }, [sendMessage, status])

  return {
    state: {
      messages,
      inputValue,
      statusLabel,
      statusColor,
      showTyping,
      canSend,
      listRef,
      inputRef,
    },
    actions: {
      setInputValue,
      handleSend,
      handleListScroll,
      resetDraft: () => setInputValue(''),
    },
  }
}
