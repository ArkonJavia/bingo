import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Alert } from 'react-native';
import io from 'socket.io-client';
import Home from './src/screens/Home';
import Lobby from './src/screens/Lobby';
import Game from './src/screens/Game';
import Ranking from './src/components/Ranking';

const socket = io('http://localhost:3001');

export default function App() {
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
        Alert.alert('Erro', res.message);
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
    <SafeAreaView style={styles.container}>
      {view === 'home' && <Home onCreate={handleCreateRoom} onJoin={handleJoinRoom} />}
      {view === 'lobby' && <Lobby room={room} isHost={isHost} onStart={handleStartGame} />}
      {view === 'game' && (
        <Game
          room={room}
          playerName={playerName}
          onBingo={handleDeclareBingo}
        />
      )}
      {room?.winners?.length > 0 && <Ranking winners={room.winners} onReset={() => setView('home')} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
});
