import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

export default function Lobby({ room, isHost, onStart }) {
  if (!room) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Sala: <Text style={styles.code}>{room.roomCode}</Text></Text>
        <Text style={styles.count}>{room.players.length} Jogadores</Text>
      </View>

      <Text style={styles.subtitle}>Jogadores:</Text>
      <FlatList
        data={room.players}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.playerTag}>
            <View style={styles.dot} />
            <Text style={styles.playerName}>{item.name} {item.id === room.hostId && '(Host)'}</Text>
          </View>
        )}
        style={styles.list}
      />

      {isHost ? (
        <TouchableOpacity style={styles.startButton} onPress={onStart}>
          <Text style={styles.startText}>Iniciar Partida</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.waitBox}>
          <Text style={styles.waitText}>Aguardando o host iniciar...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
  code: { color: '#2563eb' },
  count: { color: '#6b7280' },
  subtitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  list: { marginBottom: 20 },
  playerTag: { flex: 0.48, backgroundColor: '#e5e7eb', padding: 10, borderRadius: 8, flexDirection: 'row', alignItems: 'center', margin: '1%' },
  dot: { w: 8, h: 8, borderRadius: 4, backgroundColor: '#10b981', marginRight: 8 },
  playerName: { fontSize: 14, color: '#374151' },
  startButton: { backgroundColor: '#2563eb', padding: 18, borderRadius: 12, alignItems: 'center' },
  startText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  waitBox: { backgroundColor: '#fef3c7', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#fde68a' },
  waitText: { color: '#92400e', textAlign: 'center' }
});
