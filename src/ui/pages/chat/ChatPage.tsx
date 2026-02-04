import { useChatController } from "../../../domain/chat/useChatController";
import {
  Box,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
  CircularProgress,
} from "@mui/material";
import { MessageInput } from "../../components/chat/MessageInput";
import { MessageList } from "../../components/chat/MessageList";
import { CHAT_LOGO_URL, CHAT_TITLE } from "../../../config/chat";
import { CESAR_COLORS } from "../../../config/theme";

export function ChatPage() {
  const {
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
    actions: { setInputValue, handleSend, handleListScroll, resetDraft },
  } = useChatController();

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: CESAR_COLORS.grayLight,
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={6}
          sx={{ height: "80vh", display: "flex", flexDirection: "column" }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ p: 2 }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box component="img" src={CHAT_LOGO_URL} alt="Cesar" sx={{ height: 24 }} />
              <Typography variant="h6" fontWeight={700} color={CESAR_COLORS.black}>
                {CHAT_TITLE}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: statusColor,
                }}
              />
              <Typography variant="body2" color={CESAR_COLORS.grayDark}>
                {statusLabel}
              </Typography>
            </Stack>
          </Stack>
          <Divider />
          <MessageList
            messages={messages}
            listRef={listRef}
            onScroll={handleListScroll}
          />
          {showTyping && (
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ px: 2, pb: 1 }}
            >
              <CircularProgress size={14} sx={{ color: CESAR_COLORS.orange }} />
              <Typography variant="body2" color="text.secondary">
                Digitando...
              </Typography>
            </Stack>
          )}
          <Divider />
          <MessageInput
            value={inputValue}
            onChange={setInputValue}
            onSend={handleSend}
            onResetDraft={resetDraft}
            inputRef={inputRef}
            inputDisabled={false}
            sendDisabled={!canSend}
          />
        </Paper>
      </Container>
    </Box>
  );
}
