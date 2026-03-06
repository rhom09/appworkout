import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, ChevronDown, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';

const { width } = Dimensions.get('window');

export default function MeasureChart({ navigation, route }: any) {
  const { measure, unit } = route.params || { measure: 'Peso', unit: 'kg' };
  const [period, setPeriod] = useState('Últimos 4 meses');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={24} color={COLORS.text_header} />
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>{measure}</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>{period}</Text>
          <ChevronDown size={20} color={COLORS.text_muted} />
        </TouchableOpacity>

        <View style={styles.chartContainer}>
          <View style={styles.mockChart}>
            <View style={styles.chartArea} />
            <View style={styles.chartLine} />
            
            <View style={styles.yAxis}>
              <Text style={styles.axisText}>85 {unit}</Text>
              <Text style={styles.axisText}>80 {unit}</Text>
              <Text style={styles.axisText}>75 {unit}</Text>
            </View>
            
            <View style={styles.xAxis}>
              <Text style={styles.axisText}>Ago</Text>
              <Text style={styles.axisText}>Set</Text>
              <Text style={styles.axisText}>Out</Text>
              <Text style={styles.axisText}>Nov</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Média</Text>
            <Text style={styles.statValue}>82.4 {unit}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Variação</Text>
            <Text style={[styles.statValue, { color: '#4CAF50' }]}>-2.1 {unit}</Text>
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
    ...TYPOGRAPHY.h2,
    fontSize: 20,
    fontWeight: '800',
  },
  content: {
    padding: 24,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bg_elevated,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 32,
  },
  dropdownText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text_header,
  },
  chartContainer: {
    ...COMPONENTS.card,
    padding: 20,
    height: 300,
    marginBottom: 32,
  },
  mockChart: {
    flex: 1,
    position: 'relative',
  },
  chartArea: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    right: 0,
    top: 40,
    backgroundColor: COLORS.primary,
    opacity: 0.05,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  chartLine: {
    position: 'absolute',
    bottom: 140,
    left: 40,
    right: 0,
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  yAxis: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 40,
    justifyContent: 'space-between',
  },
  xAxis: {
    position: 'absolute',
    bottom: 0,
    left: 40,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  axisText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontSize: 10,
    fontWeight: '600',
  },
  statsCard: {
    ...COMPONENTS.card,
    flexDirection: 'row',
    padding: 24,
    gap: 40,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    ...TYPOGRAPHY.label,
    fontSize: 10,
    marginBottom: 8,
  },
  statValue: {
    ...TYPOGRAPHY.h2,
    fontSize: 20,
    fontWeight: '800',
  },
});
