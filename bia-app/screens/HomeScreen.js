// screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao BIA, Felipe!</Text>
      <Text style={styles.subtitle}>O seu dashboard está pronto para receber dados.</Text>
      
      <View style={styles.buttonContainer}>
        <Button 
          title="Registrar Glicemia/Dados" 
          onPress={() => navigation.navigate('Glucose')} 
          color="#007bff"
        />
      </View>
      
      {/* Botão de Sair está no App.js */}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '80%',
    marginTop: 20,
  }
});