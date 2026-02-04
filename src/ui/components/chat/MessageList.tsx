import type { RefObject, UIEventHandler } from 'react'
import { Box } from '@mui/material'
import type { ChatMessage } from '../../../domain/chat/types'
import { CESAR_COLORS } from '../../../config/theme'
import { MessageItem } from './MessageItem'

interface MessageListProps {
  messages: ChatMessage[]
  listRef?: RefObject<HTMLUListElement | null>
  onScroll?: UIEventHandler<HTMLUListElement>
}

export function MessageList({ messages, listRef, onScroll }: MessageListProps) {
  return (
    <Box
      component="ul"
      ref={listRef}
      onScroll={onScroll}
      sx={{
        flex: 1,
        listStyle: 'none',
        m: 0,
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        overflowY: 'auto',
        scrollbarWidth: 'thin',
        scrollbarColor: `${CESAR_COLORS.orange} ${CESAR_COLORS.grayLight}`,
        '&::-webkit-scrollbar': {
          width: 8,
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: CESAR_COLORS.grayLight,
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: CESAR_COLORS.orange,
          borderRadius: 999,
        },
      }}
    >
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
    </Box>
  )
}
