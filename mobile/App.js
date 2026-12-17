import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import PlantCard from './components/PlantCard';

const plants = [
  {
    id: 1,
    name: 'Monstera',
    moisture: 22,
    status: 'Needs water',
    icon: '🌿',
  },
  {
    id: 2,
    name: 'Snake Plant',
    moisture: 15,
    status: 'Needs water',
    icon: '🪴',
  },
  {
    id: 3,
    name: 'Pothos',
    moisture: 64,
    status: 'Doing well',
    icon: '🌱',
  },
  {
    id: 4,
    name: 'Aloe Vera',
    moisture: 45,
    status: 'Doing well',
    icon: '🪴',
  },
];

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.title}>PlantPal 🌱</Text>

      <View style={styles.welcome}>
        <Text style={styles.welcomeTitle}>
          Hello, Plant Parent!
        </Text>
        <Text style={styles.welcomeText}>
          2 of your plants need watering.
        </Text>
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>My Plants</Text>
        <Text style={styles.plantCount}>
          {plants.length} plants
        </Text>
      </View>

      {plants.map((item) => (
        <PlantCard
          key={item.id}
          name={item.name}
          moisture={item.moisture}
          status={item.status}
          icon={item.icon}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF5F0',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#123F3D',
    marginBottom: 20,
  },

  welcome: {
    backgroundColor: '#125452',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },

  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  welcomeText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginTop: 8,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#123F3D',
  },

  plantCount: {
    fontSize: 13,
    color: '#455F58',
  },
});
