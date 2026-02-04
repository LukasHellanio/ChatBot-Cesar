# Chat Reverso (React + TypeScript + MUI)

Aplicação de chat simples com WebSocket que envia a mensagem para `ws://localhost:8080` e recebe a resposta invertida.

## Como rodar

Frontend:

```bash
cd ChatBot
npm install
npm run dev
```

Backend (WebSocket):

```bash
cd ChatBot/server
node server.cjs
```

## Testes

Rodar a suíte completa:

```bash
npm run test:run
```

Rodar em modo watch:

```bash
npm run test
```

## Estrutura de pastas

```
src/
  config/
    constants.ts     # Constantes (título, logo, URL)
    helpers.ts       # Helpers (status, welcome message)
    theme.ts         # Paleta CESAR
    chat.ts          # Barrel exports
  domain/
    chat/
      types.ts           # Entidades do domínio (ChatMessage, Sender, IncomingMessage)
      useChatController.ts # Lógica do chat (estado, fila, scroll, status)
  infra/
    websocket/
      useChatSocket.ts   # Infra de comunicação (abertura/fechamento do socket)
  ui/
    components/
      chat/
        MessageInput.tsx
        MessageItem.tsx
        MessageList.tsx
    pages/
      chat/
        ChatPage.tsx
```

## Decisões de arquitetura (e por quê)

- **Separação por camadas (domain / infra / ui)**: facilita leitura e manutenção. O domínio fica independente da UI, e a infra encapsula o WebSocket, evitando acoplamento e duplicidade de conexão.
- **Controller de chat no domínio** (`useChatController`): UI fica declarativa e o fluxo (fila, scroll, estados) fica isolado para evoluir/testar.
- **Hook `useChatSocket` isolado**: concentra ciclo de vida do socket, evitando múltiplas conexões por re-render e deixando o uso simples na UI.
- **Mensagens como entidade**: tipagem explícita (`ChatMessage`) garante consistência de dados e reduz bugs na evolução (ex.: anexos, status, etc).
- **Config centralizada** (`config/`): constantes e helpers organizados para evitar hardcode na UI.
- **Cores centralizadas** (`config/theme.ts`): uma única fonte de verdade para a paleta.
- **UI declarativa com MUI**: acelera o layout e garante consistência visual sem CSS manual espalhado.

## Escalabilidade

- **Evolução do estado**: o estado local funciona bem para o desafio; para crescer, basta migrar o array de mensagens para um store (Zustand/Redux) sem tocar na infra.
- **WebSocket resiliente**: reconexão com backoff e fila offline sem impactar a camada de UI.
- **Domínio pronto para novas features**: tipos centralizados permitem adicionar status de envio, anexos e metadados sem refatorar a interface.

## Diferenciais considerados

- **UX de scroll inteligente**: auto-scroll apenas quando o usuário está no fim da lista.
- **Feedback de status**: exibe conexão (conectando/ok/erro) no header.
- **Indicador de “digitando”**: mostra loading enquanto espera a resposta do backend.
- **Status por mensagem**: “enviando/enviado/falha” (envio local, sem ACK do backend).
- **Resiliência do socket**: reconexão automática com backoff.
- **Aprimoros de input**: Enter envia, botão de limpar e foco automático.

## Tecnologias e libs

- **React + TypeScript + Vite**: base rápida com DX moderna.
- **Material UI (MUI)**: componentes consistentes e acessíveis.
- **WebSocket (ws)**: backend mínimo para resposta reversa.

## Uso consciente de IA

Este projeto utilizou IA de forma assistiva e responsável:

- **Escrita e organização do `README.md`**: estrutura, decisões e documentação.
- **Revisão de código e nomenclatura**: sugestões de clareza e padronização.
- **Pensamento paralelo em decisões arquiteturais**: comparação de alternativas e trade-offs.