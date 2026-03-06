import React, { useState } from 'react';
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

const DAYS = [
  { id: 1, short: 'Seg', name: 'Segunda-feira' },
  { id: 2, short: 'Ter', name: 'Terça-feira' },
  { id: 3, short: 'Qua', name: 'Quarta-feira' },
  { id: 4, short: 'Qui', name: 'Quinta-feira' },
  { id: 5, short: 'Sex', name: 'Sexta-feira' },
  { id: 6, short: 'Sáb', name: 'Sábado' },
  { id: 0, short: 'Dom', name: 'Domingo' },
];

export default function Schedule({ navigation }: any) {
  const [schedule, setSchedule] = useState<Record<number, string>>({
    1: 'Treino A — Peito e Tríceps',
    3: 'Treino B — Costas e Bíceps',
    5: 'Treino C — Pernas',
    6: 'Treino D — Ombro e Abdomen',
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <Text style={styles.headerTitle}>Minha Semana</Text>
        </header>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          <View style={styles.dayList}>
            {DAYS.map((day) => {
              const isRestDay = !schedule[day.id];
              return (
                <TouchableOpacity
                  key={day.id}
                  style={[
                    styles.dayCard,
                    { borderLeftColor: isRestDay ? '#3F3F46' : '#F5A623' },
                  ]}
                  activeOpacity={0.7}
                >
                  <View style={styles.dayInfo}>
                    <Text style={[styles.dayLabel, isRestDay && styles.dayLabelRest]}>
                      {day.short.toUpperCase()}
                    </Text>
                    <Text style={[styles.workoutTitle, isRestDay && styles.workoutTitleRest]}>
                      {schedule[day.id] || 'Descanso 😴'}
                    </Text>
                  </View>
                  <Text style={styles.editIcon}>✎</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* Bottom Navigation Mockup for Visual Consistency */}
        <nav style={styles.navBar}>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.navIcon}>⌂</Text>
            <Text style={styles.navText}>Início</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={[styles.navIcon, styles.navIconActive]}>⚖</Text>
            <Text style={[styles.navText, styles.navTextActive]}>Treinos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📅</Text>
            <Text style={styles.navText}>Plano</Text>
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
    marginBottom: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
  },
  dayList: {
    gap: 12,
    paddingBottom: 120,
  },
  dayCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    borderLeftWidth: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  dayInfo: {
    flex: 1,
  },
  dayLabel: {
    color: '#F5A623',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
  },
  dayLabelRest: {
    color: '#6B7280',
  },
  workoutTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  workoutTitleRest: {
    color: '#6B7280',
  },
  editIcon: {
    color: '#F5A623',
    fontSize: 18,
    marginLeft: 16,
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
