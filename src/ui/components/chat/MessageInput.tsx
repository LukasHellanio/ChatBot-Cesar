import { Box, Button, Stack, TextField } from '@mui/material'
import { CESAR_COLORS } from '../../../config/theme'

interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  onResetDraft?: () => void
  inputRef?: React.RefObject<HTMLInputElement | null>
  inputDisabled?: boolean
  sendDisabled?: boolean
}

export function MessageInput({
  value,
  onChange,
  onSend,
  onResetDraft,
  inputRef,
  inputDisabled = false,
  sendDisabled = false,
}: MessageInputProps) {
  return (
    <Box
      component="form"
      onSubmit={(event) => {
        event.preventDefault()
        onSend()
      }}
      sx={{ p: 2 }}
    >
      <Stack direction="row" spacing={2}>
        <TextField
          fullWidth
          size="small"
          placeholder="Digite sua mensagem"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          inputRef={inputRef}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              onSend()
            }
          }}
          disabled={inputDisabled}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: CESAR_COLORS.grayMedium },
              '&:hover fieldset': { borderColor: CESAR_COLORS.orange },
              '&.Mui-focused fieldset': { borderColor: CESAR_COLORS.orange },
            },
          }}
        />
        <Button
          variant="contained"
          type="submit"
          disabled={sendDisabled}
          sx={{
            bgcolor: CESAR_COLORS.orange,
            '&:hover': { bgcolor: CESAR_COLORS.orangeLight },
          }}
        >
          Enviar
        </Button>
        {value && (
          <Button
            variant="text"
            color="inherit"
            onClick={() => onResetDraft?.()}
            disabled={inputDisabled}
          >
            Limpar
          </Button>
        )}
      </Stack>
    </Box>
  )
}
