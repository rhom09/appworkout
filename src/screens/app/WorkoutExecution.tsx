import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import { Play, Pause, SkipBack, SkipForward, X } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import RestTimer from '../../components/RestTimer';

const { width } = Dimensions.get('window');

export default function WorkoutExecution({ navigation, route }: any) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  // Mock de exercícios do treino
  const exercises = [
    { id: '1', name: 'Supino Reto', description: 'Mantenha as costas apoiadas no banco e os pés firmes no chão.', sets: 4, reps: '8-12', videoId: 'rT7DgCr-3ps' },
    { id: '2', name: 'Crucifixo', description: 'Abra os braços controladamente até sentir o alongamento do peitoral.', sets: 3, reps: '12-15', videoId: '8_6S8_6S8_6' },
  ];

  const currentExercise = exercises[currentExerciseIndex];

  const handleNext = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setShowRestTimer(true);
    } else {
      navigation.navigate('PostWorkoutFeedback');
    }
  };

  const handleBack = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
    }
  };

  const onTimerFinish = () => {
    setShowRestTimer(false);
    setCurrentExerciseIndex(prev => prev + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.videoContainer}>
        <WebView 
          style={styles.video}
          source={{ uri: `https://www.youtube.com/embed/${currentExercise.videoId}?autoplay=1&controls=0` }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
        />
        <View style={styles.videoControls}>
          <TouchableOpacity onPress={handleBack}><SkipBack size={32} color="#FFF" /></TouchableOpacity>
          <TouchableOpacity onPress={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause size={48} color="#FFF" /> : <Play size={48} color="#FFF" />}
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNext}><SkipForward size={32} color="#FFF" /></TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.exerciseHeader}>
          <Text style={styles.exerciseCounter}>Exercício {currentExerciseIndex + 1} de {exercises.length}</Text>
          <Text style={styles.exerciseTitle}>{currentExercise.name}</Text>
          <Text style={styles.exerciseDescription}>{currentExercise.description}</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Séries</Text>
            <Text style={styles.statValue}>{currentExercise.sets}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Reps</Text>
            <Text style={styles.statValue}>{currentExercise.reps}</Text>
          </View>
        </View>

        {showRestTimer && (
          <RestTimer seconds={60} onFinish={onTimerFinish} />
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.backButton, currentExerciseIndex === 0 && styles.buttonDisabled]}
          onPress={handleBack}
          disabled={currentExerciseIndex === 0}
        >
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.nextButton}
          onPress={handleNext}
        >
          <Text style={styles.nextButtonText}>
            {currentExerciseIndex === exercises.length - 1 ? 'Finalizar' : 'Avançar'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.closeButton}
        onPress={() => navigation.navigate('PostWorkoutFeedback')}
      >
        <X size={20} color="#FFF" />
        <Text style={styles.closeButtonText}>Encerrar Treino</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg_primary,
  },
  videoContainer: {
    height: width * 0.56, // 16:9 aspect ratio
    backgroundColor: '#000',
    position: 'relative',
  },
  video: {
    flex: 1,
  },
  videoControls: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  exerciseHeader: {
    marginBottom: 32,
  },
  exerciseCounter: {
    ...TYPOGRAPHY.label,
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'right',
  },
  exerciseTitle: {
    ...TYPOGRAPHY.h1,
    fontSize: 28,
    marginBottom: 12,
  },
  exerciseDescription: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.bg_card,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statLabel: {
    ...TYPOGRAPHY.label,
    color: COLORS.text_muted,
    fontSize: 10,
    marginBottom: 4,
  },
  statValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: '800',
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  backButton: {
    ...COMPONENTS.buttonSecondary,
    flex: 1,
  },
  backButtonText: {
    ...COMPONENTS.buttonSecondary.textStyle,
  },
  nextButton: {
    ...COMPONENTS.buttonPrimary,
    flex: 1,
  },
  nextButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
  },
  buttonDisabled: {
    opacity: 0.5,
    borderColor: COLORS.text_muted,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(17, 17, 17, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  closeButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
