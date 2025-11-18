// App.js
import 'react-native-gesture-handler'; // Essencial e DEVE ser a primeira importação
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator, Button, LogBox } from 'react-native';

// Importações dos Módulos do BIA (Certifique-se que estes arquivos existem e estão completos)
import { AuthContext, AuthProvider } from './AuthContext'; 
import AuthScreen from './screens/AuthScreen'; 
import HomeScreen from './screens/HomeScreen';
import GlucoseScreen from './screens/GlucoseScreen'; // Exemplo de tela de registro
import TherapyScreen from './screens/TherapyScreen'; // Exemplo de tela de terapia
import SyncScreen from './screens/SyncScreen'; // Tela de sincronização de vitais

// Desabilitar a chamada enableScreens() aqui, pois a instalação forçada da versão 3.20.0
// já resolve o problema sem a chamada explícita, evitando o erro de runtime.
// A linha 'import { enableScreens } from 'react-native-screens';' não é mais necessária aqui.

const Stack = createStackNavigator();

// Ignora avisos comuns de navegação e performance (para o MVP)
LogBox.ignoreLogs(['Non-serializable values were found in the navigation state']); 

// --- 1. Pilha Principal (AppStack) ---
// Telas que o usuário vê DEPOIS de logar (requerem JWT)
function AppStack() {
  const { signOut } = useContext(AuthContext); 
  
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: 'Dashboard BIA',
          headerRight: () => (
            <Button title="Sair" onPress={signOut} color="#ff4d4d" />
          ),
        }} 
      />
      <Stack.Screen name="Glucose" component={GlucoseScreen} options={{ title: 'Reg. Glicemia' }} />
      <Stack.Screen name="Therapy" component={TherapyScreen} options={{ title: 'Terapia 40 Hz' }} />
      <Stack.Screen name="Sync" component={SyncScreen} options={{ title: 'Sincronizar Vitals' }} />
      {/* Adicione outras telas aqui: Pressão, Exames, Insights, etc. */}
    </Stack.Navigator>
  );
}

// --- 2. Pilha de Autenticação (AuthStack) ---
// Telas que o usuário vê ANTES de logar
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={AuthScreen} />
    </Stack.Navigator>
  );
}

// --- 3. Root Navigator (Gerencia o Estado de Login) ---
function RootNavigator() {
  const { userToken, isLoading } = useContext(AuthContext);

  if (isLoading) {
    // Mostra tela de carregamento enquanto verifica o token no AsyncStorage
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userToken ? (
        // Se o token existe, mostra o AppStack (Telas internas)
        <Stack.Screen name="App" component={AppStack} />
      ) : (
        // Se não, mostra o AuthStack (Login/Cadastro)
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}

// --- Componente Raiz ---
export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}