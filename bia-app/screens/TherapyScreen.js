// screens/TherapyScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import { registerTherapy } from '../api/apiService';

// O áudio 40Hz (ex: onda senoidal) deve ser um arquivo local ou URI
const HZ_40_URI = 'https://exemplo.com/40hz_audio.mp3'; // SUBSTITUA POR UMA URI REAL OU ARQUIVO LOCAL

export default function TherapyScreen() {
  const [sound, setSound] = useState();
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0); // Duração em segundos
  const timerRef = React.useRef(null);

  useEffect(() => {
    // Carregar o áudio ao montar
    async function loadSound() {
      const { sound } = await Audio.Sound.createAsync({ uri: HZ_40_URI }, { shouldPlay: false });
      setSound(sound);
      // Configurar o áudio para repetir indefinidamente
      await sound.setIsLoopingAsync(true);
    }
    loadSound();

    return () => {
      // Descarregar o áudio ao desmontar a tela
      if (sound) {
        sound.unloadAsync();
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const togglePlayback = async () => {
    if (!sound) return;

    if (isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
      clearInterval(timerRef.current);
      // Registrar a sessão quando o usuário parar
      await registerSession();
    } else {
      await sound.playAsync();
      setIsPlaying(true);
      // Iniciar timer
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
  };
  
  const registerSession = async () => {
      if (duration === 0) return;
      
      const duration_min = Math.round(duration / 60);
      
      try {
          const response = await registerTherapy('Frequencia_Gama_40Hz', duration_min, {
              frequencia: 40,
              modo: 'audio_pulsado'
          });
          Alert.alert('Sessão Registrada', `Sessão de 40Hz de ${duration_min} minutos enviada para análise!`);
      } catch (error) {
          Alert.alert('Erro', 'Falha ao registrar sessão de terapia. Verifique a API.');
      } finally {
          setDuration(0);
      }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Terapia de Frequência (40 Hz)</Text>
      <Text style={styles.timer}>Tempo: {Math.floor(duration / 60)} min {duration % 60} seg</Text>
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: isPlaying ? '#ff4d4d' : '#4CAF50' }]}
        onPress={togglePlayback}
      >
        <Text style={styles.buttonText}>{isPlaying ? 'Parar & Registrar' : 'Iniciar 40 Hz'}</Text>
      </TouchableOpacity>
      
      <Text style={styles.note}>
        *A sessão será registrada no backend e o Orchestrator irá correlacionar com o seu sono noturno.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
    timer: { fontSize: 36, marginBottom: 40 },
    button: {
        padding: 15,
        borderRadius: 10,
        width: 250,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    note: {
        marginTop: 40,
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
    }
});