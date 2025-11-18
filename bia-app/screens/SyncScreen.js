// screens/SyncScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SyncScreen() {
  return (
    <View style={styles.container}>
      <Text>Módulo de Sincronização (Google Fit/HealthKit)</Text>
      <Text>Pronto para implementar a lógica de HealthService.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});