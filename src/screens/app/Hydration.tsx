import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { ChevronLeft, ChevronRight, Droplets, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import api from '../../services/api';

export default function Hydration() {
  const [consumed, setConsumed] = useState(0);
  const [goal, setGoal] = useState(3000);
  const [fillAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const percentage = Math.min(consumed / goal, 1);
    Animated.timing(fillAnim, {
      toValue: percentage,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [consumed, goal]);

  const addWater = async (amount: number) => {
    try {
      setConsumed(prev => prev + amount);
      await api.post('/hydration/add', { amount });
    } catch (error) {
      console.error('Erro ao adicionar água:', error);
    }
  };

  const Glass = ({ amount, size }: { amount: number, size: number }) => (
    <TouchableOpacity 
      style={[styles.glassContainer, { width: size, height: size + 20 }]} 
      onPress={() => addWater(amount)}
      activeOpacity={0.7}
    >
      <View style={[styles.glass, { width: size, height: size }]}>
        <View style={styles.waterFill} />
        <Text style={styles.glassText}>{amount}ml</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Hidrate-se</Text>
        </View>
        <View style={styles.dateNavigator}>
          <ChevronLeft size={20} color={COLORS.text_muted} />
          <Text style={styles.dateText}>Novembro 2024</Text>
          <ChevronRight size={20} color={COLORS.text_muted} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.mainDisplay}>
          <View style={styles.progressCircle}>
            <Animated.View 
              style={[
                styles.progressFill, 
                { 
                  height: fillAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%']
                  }) 
                }
              ]} 
            />
            <View style={styles.displayTextContainer}>
              <Text style={styles.consumedValue}>{consumed}</Text>
              <Text style={styles.unit}>ml</Text>
            </View>
          </View>
        </View>

        <View style={styles.glassesRow}>
          <Glass amount={100} size={60} />
          <Glass amount={250} size={80} />
          <Glass amount={400} size={100} />
        </View>

        <View style={styles.goalCard}>
          <Text style={styles.goalLabel}>Meta de consumo de água (ml)</Text>
          <Text style={styles.goalValue}>{goal}</Text>
          <Text style={styles.goalNote}>Meta calculada com base nas suas medidas corporais</Text>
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
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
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
  dateNavigator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  dateText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  mainDisplay: {
    marginVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.bg_elevated,
    borderWidth: 4,
    borderColor: COLORS.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#2196F3',
    opacity: 0.3,
  },
  displayTextContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  consumedValue: {
    ...TYPOGRAPHY.h1,
    fontSize: 48,
    fontWeight: '800',
  },
  unit: {
    ...TYPOGRAPHY.body,
    fontSize: 18,
    color: COLORS.text_muted,
    marginLeft: 4,
  },
  glassesRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 48,
  },
  glassContainer: {
    alignItems: 'center',
  },
  glass: {
    backgroundColor: COLORS.bg_elevated,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  waterFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '40%',
    backgroundColor: '#2196F3',
    opacity: 0.5,
  },
  glassText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_header,
    fontSize: 12,
    fontWeight: '700',
  },
  goalCard: {
    ...COMPONENTS.card,
    width: '100%',
    padding: 24,
  },
  goalLabel: {
    ...TYPOGRAPHY.label,
    fontSize: 10,
    marginBottom: 8,
  },
  goalValue: {
    ...TYPOGRAPHY.h1,
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  goalNote: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 12,
    lineHeight: 18,
  },
});
