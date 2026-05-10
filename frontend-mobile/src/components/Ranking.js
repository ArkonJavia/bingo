import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';

export default function Ranking({ winners, onReset }) {
  return (
    <Modal transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.emoji}>🏆</Text>
          <Text style={styles.title}>BINGO!</Text>
          <Text style={styles.subtitle}>Temos vencedores na sala!</Text>

          <ScrollView style={styles.list}>
            {winners.map((winner, index) => (
              <View key={winner.id} style={[styles.item, index === 0 && styles.firstItem]}>
                <View style={styles.row}>
                  <Text style={[styles.rank, index === 0 && styles.firstRank]}>#{index + 1}</Text>
                  <Text style={styles.name}>{winner.name}</Text>
                </View>
                <Text style={styles.time}>{new Date(winner.timestamp).toLocaleTimeString()}</Text>
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.closeButton} onPress={onReset}>
            <Text style={styles.closeText}>Jogar Novamente</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modal: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center', maxHeight: '80%' },
  emoji: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 32, fontWeight: '900', color: '#1f2937' },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 20 },
  list: { width: '100%', marginBottom: 20 },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 12, backgroundColor: '#f9fafb', marginBottom: 10, borderWidth: 1, borderColor: '#f3f4f6' },
  firstItem: { backgroundColor: '#fffbeb', borderColor: '#fde68a' },
  row: { flexDirection: 'row', alignItems: 'center' },
  rank: { fontSize: 18, fontWeight: 'bold', color: '#9ca3af', marginRight: 15 },
  firstRank: { color: '#d97706' },
  name: { fontSize: 16, fontWeight: '600', color: '#374151' },
  time: { fontSize: 10, color: '#9ca3af' },
  closeButton: { width: '100%', backgroundColor: '#2563eb', padding: 15, borderRadius: 10, alignItems: 'center' },
  closeText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});
