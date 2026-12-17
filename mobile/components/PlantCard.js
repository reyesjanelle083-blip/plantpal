import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PlantCard({ name, moisture, status, icon }) {
  return (
    <View style={styles.card}>

      <View style={styles.iconBox}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.moisture}>
          Moisture: {moisture}%
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${moisture}%` }
            ]}
          />
        </View>

        <Text style={styles.status}>{status}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1E0D5',
    padding: 14,
    marginBottom: 12,
  },

  iconBox: {
    width: 60,
    height: 70,
    backgroundColor: '#DCEADE',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  icon: {
    fontSize: 32,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#123F3D',
  },

  moisture: {
    fontSize: 12,
    color: '#455F58',
    marginTop: 4,
  },

  progressBar: {
    height: 6,
    backgroundColor: '#DCEADE',
    borderRadius: 5,
    marginVertical: 8,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#287B60',
    borderRadius: 5,
  },

  status: {
    fontSize: 12,
    color: '#125452',
  },

  arrow: {
    fontSize: 24,
    color: '#125452',
    marginLeft: 12,
  },
});
