// screens/AuthScreen.js
import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import { login, signup } from '../api/apiService';
import { AuthContext } from '../AuthContext';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { signIn } = useContext(AuthContext); // Pega a função signIn do contexto

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha E-mail e Senha.');
      return;
    }

    setLoading(true);
    let result;

    if (isLogin) {
      // Chama a função de login
      result = await login(email, password);
    } else {
      // Chama a função de cadastro
      result = await signup(email, password);
    }

    setLoading(false);

    if (result.success) {
      // Se a autenticação foi bem-sucedida, o token é salvo e o estado do Contexto é atualizado.
      // O token já foi salvo em apiService, mas atualizamos o contexto para navegar.
      signIn(await AsyncStorage.getItem('userToken')); 
    } else {
      Alert.alert(isLogin ? 'Falha no Login' : 'Falha no Cadastro', result.error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BIA - Bio-Intelligence Assistant</Text>
      <Text style={styles.subtitle}>{isLogin ? 'Fazer Login' : 'Criar Conta'}</Text>
      
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" style={styles.buttonSpacing} />
      ) : (
        <Button 
          title={isLogin ? 'Entrar' : 'Cadastrar'} 
          onPress={handleAuth} 
          color="#007bff"
        />
      )}

      <TouchableOpacity 
        onPress={() => setIsLogin(!isLogin)} 
        style={styles.toggleButton}
      >
        <Text style={styles.toggleText}>
          {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça Login'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#007bff',
  },
  subtitle: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  buttonSpacing: {
    marginTop: 10,
    marginBottom: 10,
  },
  toggleButton: {
    marginTop: 20,
    alignSelf: 'center',
  },
  toggleText: {
    color: '#007bff',
    fontSize: 16,
  },
});