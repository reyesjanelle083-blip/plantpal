import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

const colors = {
  primary: '#12544F',
  accent: '#2A8261',
  sage: '#8FBC94',
  activeTab: '#C3DCC6',
  softGreen: '#DCEBDD',
  background: '#F0F8F3',
  surface: '#FFFFFF',
  border: '#C8E0CC',
  text: '#10272A',
};

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PlantPal 🌱</Text>

      <View style={styles.card}>
        <Text style={styles.greeting}>Hello, Plant Parent!</Text>
        <Text style={styles.welcome}>Welcome! Let's keep your plants happy.</Text>
      </View>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: 6,
  },
  welcome: {
    fontSize: 14,
    color: colors.surface,
  },
});