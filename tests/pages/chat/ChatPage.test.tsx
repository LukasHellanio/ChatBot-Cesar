import { render, screen, waitFor } from '@testing-library/react'
import { ChatPage } from '../../../src/ui/pages/chat/ChatPage'

describe('ChatPage', () => {
  it('renderiza o header com logo e título', () => {
    render(<ChatPage />)

    expect(screen.getByText('Cesar ChatBot')).toBeInTheDocument()
    expect(screen.getByAltText('Cesar')).toBeInTheDocument()
  })

  it('exibe status de conexão', async () => {
    render(<ChatPage />)

    await waitFor(() => {
      expect(screen.getByText('Conectado')).toBeInTheDocument()
    })
  })
})
