const io = require('socket.io-client');
const { exec } = require('child_process');

async function runTest() {
  console.log('Starting integration test...');

  const serverUrl = 'http://localhost:3001';
  let hostSocket, playerSocket;
  let roomCode = '';

  const words = Array.from({ length: 25 }, (_, i) => `Word${i + 1}`);

  try {
    // 1. Host creates room
    hostSocket = io(serverUrl);
    await new Promise((resolve) => {
      hostSocket.emit('create-room', { hostName: 'HostJules', wordSet: words }, (res) => {
        console.log('Room created:', res.roomCode);
        roomCode = res.roomCode;
        resolve();
      });
    });

    // 2. Player joins room
    playerSocket = io(serverUrl);
    await new Promise((resolve) => {
      playerSocket.emit('join-room', { roomCode, playerName: 'PlayerJules' }, (res) => {
        console.log('Player joined success:', res.success);
        resolve();
      });
    });

    // 3. Listen for game start
    const gameStartPromise = new Promise((resolve) => {
      playerSocket.on('game-started', (data) => {
        console.log('Game started received by player');
        resolve();
      });
    });

    // Host starts game
    hostSocket.emit('start-game', { roomCode });
    await gameStartPromise;

    // 4. Player declares Bingo
    const bingoPromise = new Promise((resolve) => {
      hostSocket.on('bingo-declared', (data) => {
        console.log('Bingo declared! Winners:', data.winners.map(w => w.name));
        if (data.winners.length > 0) resolve();
      });
    });

    playerSocket.emit('declare-bingo', { roomCode });
    await bingoPromise;

    console.log('Integration test PASSED');
    process.exit(0);
  } catch (err) {
    console.error('Test FAILED:', err);
    process.exit(1);
  }
}

runTest();
