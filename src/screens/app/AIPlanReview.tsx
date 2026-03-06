import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { COLORS } from '../../theme';

export default function AIPlanReview({ navigation }: any) {
  const [plan, setPlan] = useState([
    {
      day: 'Segunda',
      workout: 'Treino A — Peito e Tríceps',
      exercises: [
        { id: '1', name: 'Supino Reto', sets: 3, reps: '10–12', rest: '60s' },
        { id: '2', name: 'Crucifixo', sets: 3, reps: '12', rest: '60s' },
        { id: '3', name: 'Tríceps Pulley', sets: 3, reps: '12–15', rest: '45s' },
      ],
    },
  ]);

  const removeExercise = (dayIndex: number, exId: string) => {
    const newPlan = [...plan];
    newPlan[dayIndex].exercises = newPlan[dayIndex].exercises.filter((ex) => ex.id !== exId);
    setPlan(newPlan);
  };

  const updateExercise = (dayIndex: number, exId: string, field: string, value: string) => {
    const newPlan = [...plan];
    const ex = newPlan[dayIndex].exercises.find((e) => e.id === exId);
    if (ex) {
      (ex as any)[field] = value;
      setPlan(newPlan);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerTitleRow}>
            <Text style={styles.headerTitle}>Seu Plano Personalizado</Text>
            <View style={styles.iaBadge}>
              <Text style={styles.iaBadgeText}>IA 🤖</Text>
            </View>
          </View>
        </header>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          <View style={styles.successBanner}>
            <Text style={styles.successText}>
              ✅ Plano gerado com sucesso para 4 dias/semana de hipertrofia
            </Text>
          </View>

          <View style={styles.planList}>
            {plan.map((day, dayIndex) => (
              <View key={dayIndex} style={styles.dayCard}>
                <View style={styles.dayCardHeader}>
                  <View>
                    <Text style={styles.dayLabel}>{day.day.toUpperCase()}</Text>
                    <Text style={styles.workoutTitle}>{day.workout}</Text>
                  </View>
                  <Text style={styles.expandIcon}>▼</Text>
                </View>

                <View style={styles.exerciseList}>
                  {day.exercises.map((ex) => (
                    <View key={ex.id} style={styles.exerciseItem}>
                      <View style={styles.exerciseInfo}>
                        <TextInput
                          style={styles.exerciseNameInput}
                          value={ex.name}
                          onChangeText={(val) => updateExercise(dayIndex, ex.id, 'name', val)}
                        />
                        <Text style={styles.exerciseMeta}>
                          {ex.sets}×{ex.reps} | {ex.rest} rest
                        </Text>
                      </View>
                      <TouchableOpacity onPress={() => removeExercise(dayIndex, ex.id)}>
                        <Text style={styles.editIcon}>✎</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        <footer style={styles.footer}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => {
              Alert.alert('Sucesso', 'Plano salvo e cronograma atualizado!', [
                { text: 'Bora treinar!', onPress: () => navigation.navigate('Home') },
              ]);
            }}
          >
            <Text style={styles.saveButtonText}>SALVAR E COMEÇAR</Text>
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
    gap: 12,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  iaBadge: {
    backgroundColor: '#F5A623',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  iaBadgeText: {
    color: '#111111',
    fontSize: 10,
    fontWeight: '800',
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: 24,
  },
  successBanner: {
    backgroundColor: '#1E1E1E',
    borderLeftWidth: 3,
    borderLeftColor: '#F5A623',
    padding: 16,
    borderRadius: 8,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    marginBottom: 24,
  },
  successText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
  },
  planList: {
    gap: 16,
    paddingBottom: 100,
  },
  dayCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    overflow: 'hidden',
  },
  dayCardHeader: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  dayLabel: {
    color: '#F5A623',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  workoutTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  expandIcon: {
    color: '#6B7280',
    fontSize: 12,
  },
  exerciseList: {
    padding: 16,
    gap: 16,
  },
  exerciseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseNameInput: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
    padding: 0,
  },
  exerciseMeta: {
    color: '#6B7280',
    fontSize: 12,
  },
  editIcon: {
    color: '#F5A623',
    fontSize: 14,
    marginLeft: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: 40,
    backgroundColor: '#111111',
  },
  saveButton: {
    height: 56,
    backgroundColor: '#F5A623',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
