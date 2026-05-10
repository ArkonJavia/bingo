# Bingo Multiplayer MVP

Este é o MVP de um aplicativo de Bingo Multiplayer em tempo real, com suporte para Web e Mobile.

## 🚀 Como Executar

### 1. Backend
O backend utiliza Node.js, Socket.IO e um banco de dados MongoDB em memória.

```bash
cd backend
npm install
npm start
```
O servidor rodará na porta `3001`.

### 2. Frontend Web
O frontend web foi construído com React, Vite e Tailwind CSS.

```bash
cd frontend-web
npm install
npm run dev
```
Acesse `http://localhost:5173`.

### 3. Frontend Mobile
O frontend mobile utiliza React Native.

```bash
cd frontend-mobile
npm install
# Para rodar (requer ambiente React Native configurado)
# npx react-native run-android ou npx react-native run-ios
```

## 🎮 Fluxo do Jogo

1.  **Host**: Cria uma sala informando seu nome e um set de 25+ palavras.
2.  **Jogador**: Entra na sala usando o código gerado pelo Host.
3.  **Lobby**: O Host aguarda todos entrarem e inicia a partida.
4.  **Partida**:
    *   O **Host** tem um painel para anunciar palavras manualmente.
    *   Os **Jogadores** recebem uma cartela 5x5 embaralhada.
    *   Palavras só podem ser marcadas se já tiverem sido anunciadas pelo Host.
    *   O sistema detecta automaticamente se o jogador tem uma linha, coluna ou diagonal completa.
5.  **Bingo**: Ao completar uma linha/coluna/diagonal, o botão "BINGO!" é ativado. O servidor valida a cartela antes de registrar o vencedor.
6.  **Ranking**: Todos os jogadores podem ver o ranking em tempo real conforme os bingos são declarados.

## 🛠️ Tecnologias Utilizadas

*   **Backend**: Node.js, Socket.IO, MongoDB (Memory Server).
*   **Web**: React, Vite, Tailwind CSS, Lucide React.
*   **Mobile**: React Native, Socket.IO Client.

## 🧪 Testes
Para rodar o teste de integração do fluxo completo:
```bash
cd backend
node test-flow.js
```
