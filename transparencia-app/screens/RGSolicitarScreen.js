import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function RGSolicitarScreen() {
  const [nome, setNome] = useState('');
  const [mae, setMae] = useState('');
  const [dataNasc, setDataNasc] = useState('');

  const handleSubmit = () => {
    if (!nome || !mae || !dataNasc) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos');
      return;
    }
    // Por enquanto apenas mocka protocolo
    const protocolo = Math.floor(Math.random() * 900000 + 100000).toString();
    Alert.alert('Protocolo gerado', `Anote seu número de protocolo: ${protocolo}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome completo</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="João da Silva" />

      <Text style={styles.label}>Nome da mãe</Text>
      <TextInput style={styles.input} value={mae} onChangeText={setMae} placeholder="Maria da Silva" />

      <Text style={styles.label}>Data de nascimento</Text>
      <TextInput style={styles.input} value={dataNasc} onChangeText={setDataNasc} placeholder="dd/mm/aaaa" />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Gerar protocolo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    marginTop: 10,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#0066cc',
    padding: 20,
    borderRadius: 8,
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
  },
});
