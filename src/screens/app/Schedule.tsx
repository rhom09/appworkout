import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, FlatList, Dimensions } from 'react-native';
import { ChevronRight, Plus, X, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';

const DAYS = [
  { id: 0, name: 'Domingo' },
  { id: 1, name: 'Segunda-feira' },
  { id: 2, name: 'Terça-feira' },
  { id: 3, name: 'Quarta-feira' },
  { id: 4, name: 'Quinta-feira' },
  { id: 5, name: 'Sexta-feira' },
  { id: 6, name: 'Sábado' },
];

export default function Schedule({ navigation }: any) {
  const [schedule, setSchedule] = useState<Record<number, string>>({
    1: 'Hipertrofia A',
    3: 'Hipertrofia B',
    5: 'Hipertrofia C',
  });

  const [showPicker, setShowPicker] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const templates = [
    { id: '1', name: 'Hipertrofia A' },
    { id: '2', name: 'Hipertrofia B' },
    { id: '3', name: 'Hipertrofia C' },
    { id: '4', name: 'Cardio HIIT' },
    { id: '5', name: 'Full Body' },
  ];

  const handleSelectTemplate = (templateName: string) => {
    if (selectedDay !== null) {
      setSchedule(prev => ({ ...prev, [selectedDay]: templateName }));
      setShowPicker(false);
      setSelectedDay(null);
    }
  };

  const handleRemoveTemplate = (dayId: number) => {
    const newSchedule = { ...schedule };
    delete newSchedule[dayId];
    setSchedule(newSchedule);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Cronograma</Text>
        </View>
        <Text style={styles.subtitle}>Organize sua semana de treinos</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {DAYS.map((day) => (
          <TouchableOpacity 
            key={day.id} 
            style={styles.dayCard}
            onPress={() => {
              setSelectedDay(day.id);
              setShowPicker(true);
            }}
          >
            <View style={styles.dayInfo}>
              <Text style={styles.dayName}>{day.name}</Text>
              <Text style={[styles.workoutName, !schedule[day.id] && styles.restText]}>
                {schedule[day.id] || 'Descanso 😴'}
              </Text>
            </View>
            
            <View style={styles.actions}>
              {schedule[day.id] ? (
                <TouchableOpacity 
                  onPress={() => handleRemoveTemplate(day.id)}
                  style={styles.removeButton}
                >
                  <X size={18} color={COLORS.text_muted} />
                </TouchableOpacity>
              ) : (
                <Plus size={20} color={COLORS.primary} />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {showPicker && (
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Selecionar Treino</Text>
              <TouchableOpacity onPress={() => setShowPicker(false)}>
                <X size={24} color={COLORS.text_muted} />
              </TouchableOpacity>
            </View>
            
            <FlatList 
              data={templates}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.templateItem}
                  onPress={() => handleSelectTemplate(item.name)}
                >
                  <Text style={styles.templateName}>{item.name}</Text>
                  <ChevronRight size={20} color={COLORS.text_muted} />
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.sheetList}
            />
          </View>
        </View>
      )}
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
    gap: 12,
  },
  dayCard: {
    ...COMPONENTS.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  dayInfo: {
    flex: 1,
  },
  dayName: {
    ...TYPOGRAPHY.label,
    color: COLORS.text_muted,
    fontSize: 10,
    marginBottom: 4,
  },
  workoutName: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    fontWeight: '700',
  },
  restText: {
    color: COLORS.text_muted,
    fontWeight: '500',
  },
  actions: {
    marginLeft: 16,
  },
  removeButton: {
    padding: 8,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(17, 17, 17, 0.8)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: COLORS.bg_primary,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '70%',
    paddingTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.bg_elevated,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sheetTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 20,
  },
  sheetList: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  templateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  templateName: {
    ...TYPOGRAPHY.body,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text_header,
  },
});
