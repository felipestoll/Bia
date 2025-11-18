// AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Cria o Contexto
export const AuthContext = createContext();

// Provider para encapsular o aplicativo e fornecer o estado
export const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);

  // Função para verificar se o token já existe no AsyncStorage ao iniciar o app
  const restoreToken = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        setUserToken(token);
      }
    } catch (e) {
      console.error('Falha ao restaurar token:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    restoreToken();
  }, []);

  const signIn = (token) => {
    setUserToken(token);
    AsyncStorage.setItem('userToken', token);
  };

  const signOut = () => {
    setUserToken(null);
    AsyncStorage.removeItem('userToken');
  };

  return (
    <AuthContext.Provider value={{ userToken, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};