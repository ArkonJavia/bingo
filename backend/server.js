const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { getCollection } = require('./db');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('create-room', async ({ hostName, wordSet }, callback) => {
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const rooms = await getCollection('rooms');
    const newRoom = {
      roomCode,
      hostName,
      hostId: socket.id,
      wordSet: wordSet || [],
      players: [{ id: socket.id, name: hostName, bingo: false }],
      status: 'lobby',
      winners: [],
      createdAt: new Date()
    };
    await rooms.insertOne(newRoom);
    socket.join(roomCode);
    callback({ success: true, roomCode });
    console.log(`Room created: ${roomCode} by ${hostName}`);
  });

  socket.on('join-room', async ({ roomCode, playerName }, callback) => {
    const rooms = await getCollection('rooms');
    const room = await rooms.findOne({ roomCode });

    if (!room) {
      return callback({ success: false, message: 'Sala não encontrada' });
    }

    if (room.status !== 'lobby') {
      return callback({ success: false, message: 'Jogo já em andamento' });
    }

    const players = room.players;
    players.push({ id: socket.id, name: playerName, bingo: false });

    await rooms.updateOne({ roomCode }, { $set: { players } });
    socket.join(roomCode);

    io.to(roomCode).emit('player-joined', { players });
    callback({ success: true, room });
    console.log(`${playerName} joined room ${roomCode}`);
  });

  socket.on('start-game', async ({ roomCode }) => {
    const rooms = await getCollection('rooms');
    const room = await rooms.findOne({ roomCode });

    if (room && room.hostId === socket.id) {
      await rooms.updateOne({ roomCode }, { $set: { status: 'playing' } });
      io.to(roomCode).emit('game-started', { wordSet: room.wordSet });
      console.log(`Game started in room ${roomCode}`);
    }
  });

  socket.on('declare-bingo', async ({ roomCode }) => {
    const rooms = await getCollection('rooms');
    const room = await rooms.findOne({ roomCode });

    if (room && room.status === 'playing') {
      const winners = room.winners || [];
      const alreadyWinner = winners.find(w => w.id === socket.id);

      if (!alreadyWinner) {
        const player = room.players.find(p => p.id === socket.id);
        const newWinner = {
          id: socket.id,
          name: player ? player.name : 'Unknown',
          timestamp: new Date()
        };
        winners.push(newWinner);
        await rooms.updateOne({ roomCode }, { $set: { winners } });

        io.to(roomCode).emit('bingo-declared', { winners });
        console.log(`Bingo declared by ${newWinner.name} in room ${roomCode}`);
      }
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
