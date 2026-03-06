import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, ActivityIndicator } from 'react-native';
import { ChevronLeft, Sparkles, Check, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';

const STEPS = ['Objetivo', 'Nível', 'Disponibilidade', 'Equipamentos', 'Restrições'];

export default function AIPlanner({ navigation }: any) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  // Form State
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('');
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  const [duration, setDuration] = useState(60);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [injuries, setInjuries] = useState('');

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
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

  const toggleEquipment = (item: string) => {
    setEquipment(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Objetivo
        return (
          <View style={styles.grid2x2}>
            {[
              { id: 'HYPERTROPHY', label: 'Hipertrofia', icon: '💪' },
              { id: 'STRENGTH', label: 'Força', icon: '🏋️' },
              { id: 'ENDURANCE', label: 'Resistência', icon: '🏃' },
              { id: 'FAT_LOSS', label: 'Emagrecimento', icon: '🔥' }
            ].map(item => (
              <TouchableOpacity 
                key={item.id}
                style={[styles.selectionCard, goal === item.id && styles.selectionCardActive]}
                onPress={() => setGoal(item.id)}
              >
                <Text style={styles.cardIcon}>{item.icon}</Text>
                <Text style={styles.cardLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 1: // Nível
        return (
          <View style={styles.listContainer}>
            {[
              { id: 'BEGINNER', label: 'Iniciante', desc: 'Nunca treinei ou estou parado há muito tempo.' },
              { id: 'INTERMEDIATE', label: 'Intermediário', desc: 'Treino regularmente há pelo menos 6 meses.' },
              { id: 'ADVANCED', label: 'Avançado', desc: 'Treino intenso há mais de 2 anos.' }
            ].map(item => (
              <TouchableOpacity 
                key={item.id}
                style={[styles.listCard, level === item.id && styles.listCardActive]}
                onPress={() => setLevel(item.id)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.listCardLabel}>{item.label}</Text>
                  <Text style={styles.listCardDesc}>{item.desc}</Text>
                </View>
                {level === item.id && <Check size={20} color={COLORS.primary} />}
              </TouchableOpacity>
            ))}
          </View>
        );
      case 2: // Disponibilidade
        return (
          <View style={styles.stepContent}>
            <Text style={styles.label}>Dias por semana: {daysPerWeek}</Text>
            <View style={styles.sliderMock}>
              {[2, 3, 4, 5, 6].map(val => (
                <TouchableOpacity 
                  key={val} 
                  onPress={() => setDaysPerWeek(val)}
                  style={[styles.sliderPoint, daysPerWeek === val && styles.sliderPointActive]}
                >
                  <Text style={[styles.sliderText, daysPerWeek === val && styles.sliderTextActive]}>{val}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { marginTop: 32 }]}>Duração da sessão</Text>
            <View style={styles.chipsContainer}>
              {[30, 45, 60, 90].map(val => (
                <TouchableOpacity 
                  key={val} 
                  onPress={() => setDuration(val)}
                  style={[styles.chip, duration === val && styles.chipActive]}
                >
                  <Text style={[styles.chipText, duration === val && styles.chipTextActive]}>{val}min</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      case 3: // Equipamentos
        return (
          <View style={styles.grid2x2}>
            {[
              { id: 'BARBELL', label: 'Barra', icon: '🏋️' },
              { id: 'DUMBBELLS', label: 'Halteres', icon: '🤸' },
              { id: 'MACHINES', label: 'Máquinas', icon: '🦾' },
              { id: 'BODYWEIGHT', label: 'Peso Corporal', icon: '👤' }
            ].map(item => (
              <TouchableOpacity 
                key={item.id}
                style={[styles.selectionCard, equipment.includes(item.id) && styles.selectionCardActive]}
                onPress={() => toggleEquipment(item.id)}
              >
                <Text style={styles.cardIcon}>{item.icon}</Text>
                <Text style={styles.cardLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 4: // Restrições
        return (
          <View style={styles.stepContent}>
            <Text style={styles.label}>Lesões ou limitações físicas...</Text>
            <TextInput 
              style={styles.textarea}
              placeholder="Ex: Dor no joelho esquerdo, hérnia de disco..."
              placeholderTextColor={COLORS.text_muted}
              multiline
              numberOfLines={6}
              value={injuries}
              onChangeText={setInjuries}
            />
          </View>
        );
      default:
        return null;
    }
  };

  if (isGenerating) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingIconContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
        <Text style={styles.loadingTitle}>Criando seu plano</Text>
        <Text style={styles.loadingText}>Nossa IA está analisando seu perfil para gerar o melhor treino personalizado.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => currentStep > 0 ? setCurrentStep(prev => prev - 1) : navigation.goBack()}
          style={styles.backButton}
        >
          <ChevronLeft size={24} color={COLORS.text_header} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${((currentStep + 1) / STEPS.length) * 100}%` }]} />
        </View>
        <View style={styles.logoContainer}>
          <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.stepHeader}>
          <Text style={styles.stepNumber}>Passo {currentStep + 1} de {STEPS.length}</Text>
          <Text style={styles.stepTitle}>{STEPS[currentStep]}</Text>
        </View>
        {renderStepContent()}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {currentStep === STEPS.length - 1 ? 'GERAR MEU PLANO COM AI' : 'PRÓXIMO'}
          </Text>
          {currentStep === STEPS.length - 1 && <Sparkles size={18} color={COLORS.bg_primary} fill={COLORS.bg_primary} />}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg_primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.bg_elevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  logoContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 32,
  },
  stepHeader: {
    marginBottom: 32,
  },
  stepNumber: {
    ...TYPOGRAPHY.label,
    color: COLORS.primary,
    fontSize: 12,
    marginBottom: 8,
  },
  stepTitle: {
    ...TYPOGRAPHY.h1,
    fontSize: 32,
  },
  grid2x2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  selectionCard: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: COLORS.bg_elevated,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  selectionCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.bg_elevated,
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  cardLabel: {
    ...TYPOGRAPHY.h3,
    fontSize: 14,
    fontWeight: '700',
  },
  listContainer: {
    gap: 12,
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bg_elevated,
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  listCardActive: {
    borderColor: COLORS.primary,
  },
  listCardLabel: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  listCardDesc: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 12,
  },
  stepContent: {
    width: '100%',
  },
  label: {
    ...TYPOGRAPHY.label,
    fontSize: 12,
    marginBottom: 16,
  },
  sliderMock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bg_elevated,
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sliderPoint: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderPointActive: {
    backgroundColor: COLORS.primary,
  },
  sliderText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontWeight: '700',
  },
  sliderTextActive: {
    color: COLORS.bg_primary,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: COLORS.bg_elevated,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontWeight: '600',
  },
  chipTextActive: {
    color: COLORS.bg_primary,
  },
  textarea: {
    ...COMPONENTS.input,
    height: 160,
    textAlignVertical: 'top',
    paddingTop: 16,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  nextButton: {
    ...COMPONENTS.buttonPrimary,
    flexDirection: 'row',
    gap: 12,
  },
  nextButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.bg_primary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  loadingIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.bg_elevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  loadingTitle: {
    ...TYPOGRAPHY.h1,
    fontSize: 24,
    marginBottom: 12,
  },
  loadingText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
