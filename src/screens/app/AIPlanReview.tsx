import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { X, Plus, RefreshCw, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';

export default function AIPlanReview({ navigation }: any) {
  const [plan, setPlan] = useState([
    {
      day: 'Segunda-feira',
      workout: 'Peito e Tríceps',
      exercises: [
        { id: '1', name: 'Supino Reto', sets: 4, reps: '8-12', rest: 90 },
        { id: '2', name: 'Crucifixo', sets: 3, reps: '12-15', rest: 60 },
        { id: '3', name: 'Tríceps Pulley', sets: 3, reps: '10-12', rest: 60 },
      ]
    },
    {
      day: 'Quarta-feira',
      workout: 'Costas e Bíceps',
      exercises: [
        { id: '4', name: 'Puxada Aberta', sets: 4, reps: '8-12', rest: 90 },
        { id: '5', name: 'Remada Curvada', sets: 3, reps: '10-12', rest: 90 },
        { id: '6', name: 'Rosca Direta', sets: 3, reps: '10-12', rest: 60 },
      ]
    }
  ]);

  const removeExercise = (dayIndex: number, exId: string) => {
    const newPlan = [...plan];
    newPlan[dayIndex].exercises = newPlan[dayIndex].exercises.filter(ex => ex.id !== exId);
    setPlan(newPlan);
  };

  const updateExercise = (dayIndex: number, exId: string, field: string, value: string) => {
    const newPlan = [...plan];
    const ex = newPlan[dayIndex].exercises.find(e => e.id === exId);
    if (ex) {
      (ex as any)[field] = value;
      setPlan(newPlan);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Revisão do Plano</Text>
        </View>
        <Text style={styles.subtitle}>Personalize seu treino gerado pela AI</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {plan.map((day, dayIndex) => (
          <View key={day.day} style={styles.dayCard}>
            <View style={styles.dayHeader}>
              <Text style={styles.dayTitle}>{day.day}</Text>
              <Text style={styles.workoutName}>{day.workout}</Text>
            </View>

            <View style={styles.exercisesList}>
              {day.exercises.map((ex) => (
                <View key={ex.id} style={styles.exerciseItem}>
                  <View style={styles.exerciseInfo}>
                    <TextInput 
                      style={styles.exerciseNameInput}
                      value={ex.name}
                      onChangeText={(val) => updateExercise(dayIndex, ex.id, 'name', val)}
                    />
                    <View style={styles.exerciseDetails}>
                      <TextInput 
                        style={styles.detailInput}
                        value={String(ex.sets)}
                        keyboardType="numeric"
                        onChangeText={(val) => updateExercise(dayIndex, ex.id, 'sets', val)}
                      />
                      <Text style={styles.detailLabel}>séries ×</Text>
                      <TextInput 
                        style={styles.detailInput}
                        value={ex.reps}
                        onChangeText={(val) => updateExercise(dayIndex, ex.id, 'reps', val)}
                      />
                      <Text style={styles.detailLabel}>reps</Text>
                    </View>
                  </View>
                  
                  <TouchableOpacity 
                    onPress={() => removeExercise(dayIndex, ex.id)}
                    style={styles.removeButton}
                  >
                    <X size={18} color={COLORS.text_muted} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <TouchableOpacity style={styles.addExerciseButton}>
              <Plus size={16} color={COLORS.primary} />
              <Text style={styles.addExerciseText}>Adicionar exercício</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.regenerateButton}
          onPress={() => navigation.navigate('AIPlanner')}
        >
          <RefreshCw size={18} color={COLORS.primary} />
          <Text style={styles.regenerateButtonText}>Gerar novo</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.saveButton}
          onPress={() => {
            Alert.alert('Sucesso', 'Plano salvo e cronograma atualizado!', [
              { text: 'Bora treinar!', onPress: () => navigation.navigate('Home') }
            ]);
          }}
        >
          <Text style={styles.saveButtonText}>Salvar e começar</Text>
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
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  logoContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...TYPOGRAPHY.h1,
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.text_body,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  dayCard: {
    ...COMPONENTS.card,
    padding: 20,
    marginBottom: 24,
  },
  dayHeader: {
    marginBottom: 20,
  },
  dayTitle: {
    ...TYPOGRAPHY.label,
    color: COLORS.primary,
    fontSize: 10,
    marginBottom: 4,
  },
  workoutName: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    fontWeight: '700',
  },
  exercisesList: {
    gap: 12,
    marginBottom: 20,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bg_elevated,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseNameInput: {
    ...TYPOGRAPHY.h3,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    padding: 0,
    color: COLORS.text_header,
  },
  exerciseDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailInput: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: COLORS.bg_primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    minWidth: 30,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  detailLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontSize: 12,
  },
  removeButton: {
    padding: 8,
  },
  addExerciseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: 8,
  },
  addExerciseText: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  regenerateButton: {
    ...COMPONENTS.buttonSecondary,
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  regenerateButtonText: {
    ...COMPONENTS.buttonSecondary.textStyle,
    fontSize: 13,
  },
  saveButton: {
    ...COMPONENTS.buttonPrimary,
    flex: 1.5,
  },
  saveButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
    fontSize: 13,
  },
});
