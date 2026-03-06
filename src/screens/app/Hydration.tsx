import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { COLORS } from '../../theme';
import api from '../../services/api';

export default function Hydration({ navigation }: any) {
  const [consumed, setConsumed] = useState(3500);
  const [goal, setGoal] = useState(3000);

  const addWater = async (amount: number) => {
    try {
      setConsumed((prev) => prev + amount);
      // api.post('/hydration/add', { amount }); // Comentado para preview
    } catch (error) {
      console.error('Erro ao adicionar água:', error);
    }
  };

  const removeWater = (amount: number) => {
    setConsumed((prev) => Math.max(0, prev - amount));
  };

  const Cup = ({ amount, fillHeight }: { amount: number; fillHeight: string }) => (
    <TouchableOpacity
      style={styles.cupContainer}
      onPress={() => addWater(amount)}
      activeOpacity={0.7}
    >
      <View style={styles.cupShape}>
        <View style={[styles.waterFill, { height: fillHeight }]} />
      </View>
      <Text style={styles.cupLabel}>{amount}ml</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Hidrate-se</Text>
        </header>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          {/* Calendar Section */}
          <View style={styles.calendarSection}>
            <View style={styles.calendarHeader}>
              <Text style={styles.navArrow}>‹</Text>
              <Text style={styles.calendarDate}>
                Novembro <Text style={styles.calendarYear}>2024</Text>
              </Text>
              <Text style={styles.navArrow}>›</Text>
            </View>
            <View style={styles.daysRow}>
              {['SEG', 'TER', 'QUA', 'QUI', 'SEX'].map((day, index) => {
                const isToday = day === 'QUA';
                return (
                  <View key={day} style={styles.dayItem}>
                    <Text style={[styles.dayName, isToday && styles.dayNameActive]}>{day}</Text>
                    {isToday ? (
                      <View style={styles.todayCircle}>
                        <Text style={styles.todayText}>20</Text>
                      </View>
                    ) : (
                      <Text style={styles.dayNum}>{18 + index}</Text>
                    )}
                  </View>
                );
              })}
            </View>
          </View>

          {/* Consumption Display */}
          <View style={styles.consumptionSection}>
            <Text style={styles.sectionLabel}>SEU CONSUMO DIÁRIO (ML)</Text>
            <View style={styles.counterRow}>
              <TouchableOpacity style={styles.counterBtn} onPress={() => removeWater(100)}>
                <Text style={styles.counterIcon}>−</Text>
              </TouchableOpacity>
              <Text style={styles.consumptionValue}>{consumed}</Text>
              <TouchableOpacity style={styles.counterBtn} onPress={() => addWater(100)}>
                <Text style={styles.counterIcon}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Cups Row */}
          <View style={styles.cupsRow}>
            <Cup amount={100} fillHeight="40%" />
            <Cup amount={250} fillHeight="65%" />
            <Cup amount={400} fillHeight="85%" />
          </View>

          {/* Goal Card */}
          <View style={styles.goalCard}>
            <Text style={styles.goalLabel}>Meta de consumo de água (ml)</Text>
            <View style={styles.goalValueRow}>
              <Text style={styles.goalValue}>{goal}</Text>
              <Text style={styles.goalUnit}>/ dia</Text>
            </View>
            <Text style={styles.goalDesc}>
              Mantenha-se hidratado para otimizar seus treinos e recuperação muscular.
            </Text>
          </View>
        </ScrollView>

        {/* Navigation Mock */}
        <nav style={styles.navBar}>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.navIcon}>⌂</Text>
            <Text style={styles.navText}>Início</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Templates')}>
            <Text style={styles.navIcon}>⚖</Text>
            <Text style={styles.navText}>Treinos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={[styles.navIcon, styles.navIconActive]}>💧</Text>
            <Text style={[styles.navText, styles.navTextActive]}>Hidratação</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Profile')}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navText}>Perfil</Text>
          </TouchableOpacity>
        </nav>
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
    position: 'relative',
  },
  header: {
    paddingTop: 56,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  main: {
    flex: 1,
  },
  calendarSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  navArrow: {
    color: '#6B7280',
    fontSize: 20,
  },
  calendarDate: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  calendarYear: {
    color: '#6B7280',
    marginLeft: 4,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayItem: {
    alignItems: 'center',
    minWidth: 45,
  },
  dayName: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  dayNameActive: {
    color: '#F5A623',
    fontWeight: '700',
  },
  dayNum: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  todayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5A623',
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayText: {
    color: '#111111',
    fontWeight: '700',
    fontSize: 14,
  },
  consumptionSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#6B7280',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
  },
  counterBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  consumptionValue: {
    fontSize: 52,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  cupsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  cupContainer: {
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  cupShape: {
    width: '80%',
    aspectRatio: 4 / 5,
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderRadius: 4,
    overflow: 'hidden',
    // Simulating the polygon clip-path for RN
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  waterFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#60A5FA',
  },
  cupLabel: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '500',
  },
  goalCard: {
    marginHorizontal: 24,
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 120,
  },
  goalLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 8,
  },
  goalValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 8,
  },
  goalValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F5A623',
  },
  goalUnit: {
    fontSize: 14,
    color: '#6B7280',
  },
  goalDesc: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
  },
  navBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(17, 17, 17, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 20,
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
  },
  navIcon: {
    fontSize: 20,
    color: '#6B7280',
  },
  navIconActive: {
    color: '#F5A623',
  },
  navText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  navTextActive: {
    color: '#F5A623',
    fontWeight: '700',
  },
});
