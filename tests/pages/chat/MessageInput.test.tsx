import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MessageInput } from '../../../src/ui/components/chat/MessageInput'

describe('MessageInput', () => {
  it('envia mensagem ao pressionar Enter', async () => {
    const user = userEvent.setup()
    const handleSend = vi.fn()

    render(<MessageInput value="Oi" onChange={() => undefined} onSend={handleSend} />)

    const input = screen.getByPlaceholderText('Digite sua mensagem')
    await user.click(input)
    await user.keyboard('{Enter}')
    expect(handleSend).toHaveBeenCalledTimes(1)
  })

  it('mostra botão limpar quando há texto', () => {
    render(<MessageInput value="Teste" onChange={() => undefined} onSend={() => undefined} />)

    expect(screen.getByText('Limpar')).toBeInTheDocument()
  })
})
