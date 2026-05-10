import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function Home({ onCreate, onJoin }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [words, setWords] = useState('React,Vue,Angular,Node,Docker,Git,JS,HTML,CSS,Tailwind,NextJS,Vite,Redux,SQL,NoSQL,API,Cloud,DevOps,Agile,Scrum,TDD,CI/CD,Linux,VIM,Python');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Bingo Multiplayer</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Seu Nome</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Ex: Jules"
        />
      </View>

      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.subtitle}>Criar Sala</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            value={words}
            onChangeText={setWords}
          />
          <TouchableOpacity
            onPress={() => onCreate(name, words.split(',').map(w => w.trim()))}
            disabled={!name || words.split(',').length < 25}
            style={[styles.button, (!name || words.split(',').length < 25) && styles.disabled]}
          >
            <Text style={styles.buttonText}>Criar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitle}>Entrar</Text>
          <TextInput
            style={styles.input}
            value={code}
            onChangeText={(text) => setCode(text.toUpperCase())}
            placeholder="CÓDIGO"
            autoCapitalize="characters"
          />
          <TouchableOpacity
            onPress={() => onJoin(name, code)}
            disabled={!name || !code}
            style={[styles.button, styles.greenButton, (!name || !code) && styles.disabled]}
          >
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2563eb', textAlign: 'center', marginVertical: 20 },
  section: { marginBottom: 20 },
  label: { fontSize: 16, color: '#374151', marginBottom: 5 },
  input: { backgroundColor: 'white', borderWidth: 1, borderColor: '#d1d5db', padding: 10, borderRadius: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  card: { flex: 0.48, backgroundColor: 'white', padding: 15, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  textArea: { height: 100, fontSize: 10, textAlignVertical: 'top' },
  button: { backgroundColor: '#3b82f6', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  greenButton: { backgroundColor: '#10b981' },
  buttonText: { color: 'white', fontWeight: 'bold' },
  disabled: { backgroundColor: '#d1d5db' }
});
