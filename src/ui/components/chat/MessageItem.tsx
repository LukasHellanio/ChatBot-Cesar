import { Box, Typography } from '@mui/material'
import { CESAR_COLORS } from '../../../config/theme'
import type { ChatMessage } from '../../../domain/chat/types'

interface MessageItemProps {
  message: ChatMessage
}

export function MessageItem({ message }: MessageItemProps) {
  const isUser = message.sender === 'user'
  const showStatus = isUser && message.status

  return (
    <Box component="li" sx={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
      <Box sx={{ maxWidth: '70%' }}>
        <Box
          sx={{
            px: 1.5,
            py: 1,
            borderRadius: 2,
            bgcolor: isUser ? CESAR_COLORS.userBubble : CESAR_COLORS.orangeBg,
            color: isUser ? 'inherit' : CESAR_COLORS.black,
          }}
        >
          {message.text}
        </Box>
        {showStatus && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            {message.status === 'sending'
              ? 'Enviando...'
              : message.status === 'delivered'
                ? 'Enviado'
                : message.status === 'queued'
                  ? 'Aguardando conexão'
                  : 'Falha ao enviar'}
          </Typography>
        )}
      </Box>
    </Box>
  )
}
