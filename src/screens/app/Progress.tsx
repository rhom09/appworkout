import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { TrendingUp, BarChart2, Activity, ChevronDown, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import PlanGate from '../../components/PlanGate';

const { width } = Dimensions.get('window');

export default function Progress({ navigation }: any) {
  const [selectedExercise, setSelectedExercise] = useState('Supino Reto');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Evolução</Text>
        </View>
        <Text style={styles.subtitle}>Acompanhe seus resultados</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Gráfico 1: ACWR (Pro) */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Activity size={18} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>ACWR (Carga de Trabalho)</Text>
          </View>
          <PlanGate feature="Monitoramento de ACWR">
            <View style={styles.chartPlaceholder}>
              <View style={styles.acwrLegend}>
                <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: COLORS.primary }]} /><Text style={styles.legendText}>Aguda</Text></View>
                <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: COLORS.text_muted }]} /><Text style={styles.legendText}>Crônica</Text></View>
              </View>
              <View style={styles.mockChart}>
                <View style={[styles.mockLine, { backgroundColor: COLORS.primary, height: 2, top: '40%' }]} />
                <View style={[styles.mockLine, { backgroundColor: COLORS.text_muted, height: 2, top: '60%' }]} />
                <View style={[styles.mockArea, { backgroundColor: 'rgba(255,0,0,0.05)', height: '30%', top: 0 }]} />
              </View>
              <Text style={styles.chartLabel}>Ratio: 1.1 (Ideal ✅)</Text>
            </View>
          </PlanGate>
        </View>

        {/* Gráfico 2: Volume Semanal (Todos) */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <BarChart2 size={18} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Volume Semanal (kg)</Text>
          </View>
          <View style={styles.chartPlaceholder}>
            <View style={styles.mockBarChart}>
              {[40, 65, 80, 55, 90].map((h, i) => (
                <View key={i} style={[styles.mockBar, { height: `${h}%` }]} />
              ))}
            </View>
            <View style={styles.barLabels}>
              <Text style={styles.barLabel}>S1</Text>
              <Text style={styles.barLabel}>S2</Text>
              <Text style={styles.barLabel}>S3</Text>
              <Text style={styles.barLabel}>S4</Text>
              <Text style={styles.barLabel}>S5</Text>
            </View>
          </View>
        </View>

        {/* Gráfico 3: Progressão de Carga (Pro) */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TrendingUp size={18} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Progressão de Carga</Text>
          </View>
          
          <TouchableOpacity style={styles.exerciseSelector}>
            <Text style={styles.exerciseSelectorText}>{selectedExercise}</Text>
            <ChevronDown size={16} color={COLORS.text_muted} />
          </TouchableOpacity>

          <PlanGate feature="Gráficos de Progressão">
            <View style={styles.chartPlaceholder}>
              <View style={styles.mockChart}>
                <View style={[styles.mockLine, { backgroundColor: COLORS.primary, height: 2, top: '50%', transform: [{ rotate: '-15deg' }] }]} />
              </View>
              <Text style={styles.chartLabel}>Evolução: +15% este mês</Text>
            </View>
          </PlanGate>
        </View>
      </ScrollView>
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
    gap: 32,
    paddingBottom: 40,
  },
  section: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    fontWeight: '700',
  },
  chartPlaceholder: {
    ...COMPONENTS.card,
    padding: 20,
    minHeight: 200,
  },
  acwrLegend: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontSize: 12,
  },
  mockChart: {
    height: 100,
    width: '100%',
    position: 'relative',
    marginBottom: 16,
  },
  mockLine: {
    position: 'absolute',
    width: '100%',
  },
  mockArea: {
    position: 'absolute',
    width: '100%',
  },
  chartLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  mockBarChart: {
    height: 120,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  mockBar: {
    width: 30,
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  barLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontSize: 10,
    width: 30,
    textAlign: 'center',
  },
  exerciseSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bg_elevated,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exerciseSelectorText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text_header,
  },
});
