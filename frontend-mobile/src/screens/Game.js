import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

export default function Game({ room, playerName, onBingo }) {
  const [card, setCard] = useState([]);
  const [marked, setMarked] = useState(new Array(25).fill(false));
  const [hasBingo, setHasBingo] = useState(false);

  useEffect(() => {
    const shuffled = [...room.wordSet].sort(() => 0.5 - Math.random());
    setCard(shuffled.slice(0, 25));
  }, [room.wordSet]);

  const toggleMark = (index) => {
    const newMarked = [...marked];
    newMarked[index] = !newMarked[index];
    setMarked(newMarked);
    checkBingo(newMarked);
  };

  const checkBingo = (currentMarked) => {
    const size = 5;
    let bingo = false;
    for (let i = 0; i < size; i++) {
      if (currentMarked.slice(i * size, (i + 1) * size).every(m => m)) bingo = true;
    }
    for (let i = 0; i < size; i++) {
      if ([0,1,2,3,4].every(j => currentMarked[i + j * size])) bingo = true;
    }
    if ([0, 6, 12, 18, 24].every(i => currentMarked[i])) bingo = true;
    if ([4, 8, 12, 16, 20].every(i => currentMarked[i])) bingo = true;
    setHasBingo(bingo);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.playerInfo}>Jogador: {playerName}</Text>
        <Text style={styles.roomInfo}>Sala: {room.roomCode}</Text>
      </View>

      <View style={styles.grid}>
        {card.map((word, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => toggleMark(idx)}
            style={[styles.cell, marked[idx] && styles.markedCell]}
          >
            <Text style={[styles.cellText, marked[idx] && styles.markedCellText]}>{word}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        onPress={onBingo}
        disabled={!hasBingo}
        style={[styles.bingoButton, !hasBingo && styles.disabledButton]}
      >
        <Text style={styles.bingoText}>BINGO!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: 'white', borderRadius: 8, marginBottom: 15 },
  playerInfo: { fontSize: 16, fontWeight: 'bold' },
  roomInfo: { fontSize: 14, color: '#3b82f6' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  cell: { width: '19%', height: 70, backgroundColor: 'white', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginBottom: '1%', padding: 2 },
  markedCell: { backgroundColor: '#3b82f6', borderColor: '#2563eb' },
  cellText: { fontSize: 9, textAlign: 'center', color: '#374151' },
  markedCellText: { color: 'white', fontWeight: 'bold' },
  bingoButton: { marginTop: 20, backgroundColor: '#dc2626', padding: 20, borderRadius: 15, alignItems: 'center' },
  disabledButton: { backgroundColor: '#d1d5db' },
  bingoText: { color: 'white', fontSize: 24, fontWeight: '900' }
});
