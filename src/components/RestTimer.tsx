import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Audio } from 'expo-av';

interface RestTimerProps {
  seconds: number;
  onFinish?: () => void;
  nextExerciseName?: string;
}

export default function RestTimer({ seconds, onFinish, nextExerciseName }: RestTimerProps) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  // Lógica original de som preservada
  async function playAlert() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../../assets/alert.mp3')
      );
      setSound(sound);
      await sound.playAsync();
    } catch (e) {
      console.log('Erro ao tocar som:', e);
    }
  }

  useEffect(() => {
    if (timeLeft === 0) {
      playAlert();
      if (onFinish) onFinish();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Cálculo do progresso para o círculo (SVG simulado com View no RN básico)
  // No design Stitch, é um overlay modal escuro
  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <Text style={styles.title}>Descanse</Text>
        
        <View style={styles.timerContainer}>
          {/* Círculo de progresso simulado */}
          <View style={styles.progressCircle}>
            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
          </View>
        </View>

        {nextExerciseName && (
          <Text style={styles.nextLabel}>
            próximo: <Text style={styles.nextName}>{nextExerciseName}</Text>
          </Text>
        )}

        <TouchableOpacity 
          style={styles.skipButton}
          onPress={() => setTimeLeft(0)}
          activeOpacity={0.8}
        >
          <Text style={styles.skipButtonText}>Pular descanso</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    zIndex: 100,
  },
  modal: {
    width: '100%',
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 32,
  },
  timerContainer: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  progressCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 6,
    borderColor: '#2A2A2A', // Cor de fundo do círculo
    alignItems: 'center',
    justifyContent: 'center',
    // No RN real, usaríamos react-native-svg para o progresso amarelo
  },
  timerText: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  nextLabel: {
    fontSize: 15,
    color: '#9CA3AF',
    marginBottom: 32,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  nextName: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  skipButton: {
    width: '100%',
    height: 52,
    borderWidth: 1,
    borderColor: '#F5A623',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButtonText: {
    color: '#F5A623',
    fontSize: 14,
    fontWeight: '700',
  },
});
