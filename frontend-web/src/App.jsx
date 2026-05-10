import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import Home from './components/Home';
import Lobby from './components/Lobby';
import Game from './components/Game';
import Ranking from './components/Ranking';

const socket = io('http://localhost:3001');

function App() {
  const [view, setView] = useState('home');
  const [room, setRoom] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [isHost, setIsHost] = useState(false);

  useEffect(() => {
    socket.on('player-joined', ({ players }) => {
      setRoom(prev => ({ ...prev, players }));
    });

    socket.on('game-started', ({ wordSet }) => {
      setRoom(prev => ({ ...prev, wordSet, status: 'playing' }));
      setView('game');
    });

    socket.on('bingo-declared', ({ winners }) => {
      setRoom(prev => ({ ...prev, winners }));
    });

    return () => {
      socket.off('player-joined');
      socket.off('game-started');
      socket.off('bingo-declared');
    };
  }, []);

  const handleCreateRoom = (name, words) => {
    setPlayerName(name);
    setIsHost(true);
    socket.emit('create-room', { hostName: name, wordSet: words }, (res) => {
      if (res.success) {
        setRoom({ roomCode: res.roomCode, players: [{ name, id: socket.id }], status: 'lobby' });
        setView('lobby');
      }
    });
  };

  const handleJoinRoom = (name, code) => {
    setPlayerName(name);
    setIsHost(false);
    socket.emit('join-room', { roomCode: code, playerName: name }, (res) => {
      if (res.success) {
        setRoom(res.room);
        setView('lobby');
      } else {
        alert(res.message);
      }
    });
  };

  const handleStartGame = () => {
    socket.emit('start-game', { roomCode: room.roomCode });
  };

  const handleDeclareBingo = () => {
    socket.emit('declare-bingo', { roomCode: room.roomCode });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        {view === 'home' && <Home onCreate={handleCreateRoom} onJoin={handleJoinRoom} />}
        {view === 'lobby' && <Lobby room={room} isHost={isHost} onStart={handleStartGame} />}
        {view === 'game' && (
          <Game
            room={room}
            playerName={playerName}
            onBingo={handleDeclareBingo}
          />
        )}
        {room?.winners?.length > 0 && <Ranking winners={room.winners} />}
      </div>
    </div>
  );
}

export default App;
