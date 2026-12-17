import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{item.icon}</Text>
      <Text style={styles.title}>{item.name}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Soil Moisture</Text>
        <Text style={styles.value}>{item.moisture}%</Text>

        <Text style={styles.label}>Plant Status</Text>
        <Text style={styles.value}>{item.status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF5F0',
    padding: 25,
    alignItems: 'center',
  },
  icon: {
    fontSize: 75,
    marginTop: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#123F3D',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 16,
    width: '100%',
  },
  label: {
    fontSize: 16,
    color: '#455F58',
    marginTop: 12,
  },
  value: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#125452',
    marginTop: 5,
  },
});