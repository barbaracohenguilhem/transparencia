import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

export default function GastosScreen() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Carrega JSON mockado localmente
    const gastos = require('../assets/mock/gastos.json');
    setTimeout(() => setData(gastos), 1000); // simula latência
  }, []);

  if (!data) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.orgao}</Text>
          <Text>{item.descricao}</Text>
          <Text style={styles.valor}>R$ {item.valor.toFixed(2)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 20,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  valor: {
    marginTop: 6,
    color: '#0066cc',
    fontWeight: 'bold',
  },
});
