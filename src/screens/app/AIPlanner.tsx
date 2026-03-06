import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { COLORS } from '../../theme';

const STEPS = [
  { title: 'Qual é seu objetivo?', subtitle: 'Escolha o que mais se encaixa com o que você quer agora.' },
  { title: 'Qual seu nível?', subtitle: 'Isso ajuda a IA a definir a intensidade correta.' },
  { title: 'Disponibilidade', subtitle: 'Quantos dias e quanto tempo por sessão?' },
  { title: 'Equipamentos', subtitle: 'O que você tem disponível para treinar?' },
  { title: 'Restrições', subtitle: 'Alguma lesão ou limitação física?' },
];

export default function AIPlanner({ navigation }: any) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  // Form State
  const [goal, setGoal] = useState('HYPERTROPHY');
  const [level, setLevel] = useState('BEGINNER');
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [duration, setDuration] = useState(60);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [injuries, setInjuries] = useState('');

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleGenerate();
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      navigation.navigate('AIPlanReview');
    }, 3000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Objetivo
        return (
          <View style={styles.grid2x2}>
            {[
              { id: 'HYPERTROPHY', label: 'Hipertrofia 💪' },
              { id: 'STRENGTH', label: 'Força 🏋️' },
              { id: 'ENDURANCE', label: 'Resistência 🏃' },
              { id: 'FAT_LOSS', label: 'Emagrecimento 🔥' },
            ].map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.selectionCard, goal === item.id && styles.selectionCardActive]}
                onPress={() => setGoal(item.id)}
              >
                <Text style={[styles.cardLabel, goal === item.id && styles.cardLabelActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 1: // Nível (Reutilizando grid para manter consistência visual do Stitch)
        return (
          <View style={styles.listContainer}>
            {[
              { id: 'BEGINNER', label: 'Iniciante', desc: 'Começando agora' },
              { id: 'INTERMEDIATE', label: 'Intermediário', desc: 'Treino regular' },
              { id: 'ADVANCED', label: 'Avançado', desc: 'Treino intenso' },
            ].map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.listCard, level === item.id && styles.listCardActive]}
                onPress={() => setLevel(item.id)}
              >
                <View>
                  <Text style={[styles.listCardLabel, level === item.id && styles.listCardLabelActive]}>
                    {item.label}
                  </Text>
                  <Text style={styles.listCardDesc}>{item.desc}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      default:
        return (
          <View style={styles.placeholderContent}>
            <Text style={styles.placeholderText}>Conteúdo do passo {currentStep + 1}</Text>
          </View>
        );
    }
  };

  if (isGenerating) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F5A623" />
        <Text style={styles.loadingTitle}>Criando seu plano</Text>
        <Text style={styles.loadingText}>Nossa IA está analisando seu perfil...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <TouchableOpacity
            onPress={() => (currentStep > 0 ? setCurrentStep((prev) => prev - 1) : navigation.goBack())}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Seu Plano com IA</Text>
        </header>

        <View style={styles.progressSection}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${((currentStep + 1) / STEPS.length) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Passo {currentStep + 1} de {STEPS.length}</Text>
        </View>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          <View style={styles.introSection}>
            <h2 style={styles.stepTitle}>{STEPS[currentStep].title}</h2>
            <p style={styles.stepSubtitle}>{STEPS[currentStep].subtitle}</p>
          </View>

          {renderStepContent()}
        </ScrollView>

        <footer style={styles.footer}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentStep === STEPS.length - 1 ? 'GERAR MEU PLANO' : 'PRÓXIMO'}
            </Text>
          </TouchableOpacity>
        </footer>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileContainer: {
    width: Platform.OS === 'web' ? 390 : '100%',
    height: Platform.OS === 'web' ? 844 : '100%',
    backgroundColor: '#111111',
    borderRadius: Platform.OS === 'web' ? 40 : 0,
    borderWidth: Platform.OS === 'web' ? 1 : 0,
    borderColor: '#2A2A2A',
    overflow: 'hidden',
  },
  header: {
    paddingTop: 48,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  progressSection: {
    marginTop: 24,
  },
  progressBg: {
    width: '100%',
    height: 4,
    backgroundColor: '#2A2A2A',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#F5A623',
  },
  progressText: {
    paddingHorizontal: 24,
    marginTop: 8,
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: 40,
  },
  introSection: {
    marginBottom: 32,
  },
  stepTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  stepSubtitle: {
    color: '#9CA3AF',
    fontSize: 16,
    lineHeight: 24,
  },
  grid2x2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  selectionCard: {
    width: '47%',
    height: 100,
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  selectionCardActive: {
    backgroundColor: '#2A2A2A',
    borderColor: '#F5A623',
    borderWidth: 2,
  },
  cardLabel: {
    color: '#9CA3AF',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  cardLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listContainer: {
    gap: 12,
  },
  listCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  listCardActive: {
    borderColor: '#F5A623',
  },
  listCardLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  listCardLabelActive: {
    color: '#F5A623',
  },
  listCardDesc: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  placeholderContent: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
    borderStyle: 'dashed',
    borderRadius: 14,
  },
  placeholderText: {
    color: '#6B7280',
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  nextButton: {
    height: 56,
    backgroundColor: '#F5A623',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  loadingTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 12,
  },
  loadingText: {
    color: '#9CA3AF',
    fontSize: 16,
    textAlign: 'center',
  },
});
