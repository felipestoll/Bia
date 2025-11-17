// screens/GlucoseScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { registerGlucose } from '../api/apiService';

export default function GlucoseScreen() {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!value || isNaN(parseFloat(value))) {
      Alert.alert('Erro', 'Insira um valor de glicemia válido.');
      return;
    }

    setLoading(true);
    try {
      const floatValue = parseFloat(value);
      const response = await registerGlucose(floatValue);
      
      Alert.alert('Sucesso', 'Glicemia registrada e enviada para Orquestração!');
      setValue('');
    } catch (error) {
      console.error('Erro ao registrar glicemia:', error);
      Alert.alert('Erro', 'Não foi possível enviar o registro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro Manual de Glicemia</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Valor (mg/dL)"
        value={value}
        onChangeText={setValue}
      />
      <Button 
        title={loading ? 'Enviando...' : 'Registrar Glicemia'} 
        onPress={handleSubmit} 
        disabled={loading}
      />
      <Text style={styles.note}>
        *Isso dispara a análise de ML/Orquestração no backend.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  note: {
    marginTop: 15,
    fontSize: 12,
    color: '#666',
  }
});