import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { COLORS } from '../../theme';
import PlanGate from '../../components/PlanGate';

export default function Progress({ navigation }: any) {
  const [selectedExercise, setSelectedExercise] = useState('Supino Reto');

  const VolumeBar = ({ label, percentage }: { label: string; percentage: string }) => (
    <View style={styles.barRow}>
      <Text style={styles.barLabel}>{label}</Text>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: percentage }]} />
      </View>
    </View>
  );

  const ProSection = ({ title, subtitle, icon, feature }: any) => (
    <View style={styles.proCard}>
      <View style={styles.proContentBlur}>
        <Text style={styles.proTitle}>{title}</Text>
        <Text style={styles.proSubtitle}>{subtitle}</Text>
        <View style={styles.chartMock} />
      </View>
      <View style={styles.proOverlay}>
        <Text style={styles.lockIcon}>🔒</Text>
        <Text style={styles.proOverlayTitle}>Disponível no Plano Pro</Text>
        <Text style={styles.proOverlaySubtitle}>{feature}</Text>
        <TouchableOpacity style={styles.proButton}>
          <Text style={styles.proButtonText}>DESBLOQUEAR PRO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <Text style={styles.headerTitle}>Progresso</Text>
        </header>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          {/* Volume Semanal */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Volume Semanal</Text>
              <Text style={styles.sectionSubtitle}>Últimas 4 semanas</Text>
            </View>
            <View style={styles.volumeBars}>
              <VolumeBar label="S1" percentage="40%" />
              <VolumeBar label="S2" percentage="55%" />
              <VolumeBar label="S3" percentage="75%" />
              <VolumeBar label="S4" percentage="90%" />
            </View>
          </View>

          {/* ACWR (Pro) */}
          <ProSection
            title="ACWR"
            subtitle="Carga de treinamento"
            feature="Analise sua fadiga e risco de lesão com ACWR"
          />

          {/* Progressão de Carga (Pro) */}
          <ProSection
            title="Progressão de Carga"
            subtitle="Evolução por exercício"
            feature="Acompanhe sua evolução de força em cada exercício"
          />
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
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Hydration')}>
            <Text style={styles.navIcon}>💧</Text>
            <Text style={styles.navText}>Hidratação</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={[styles.navIcon, styles.navIconActive]}>👤</Text>
            <Text style={[styles.navText, styles.navTextActive]}>Perfil</Text>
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
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -1,
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: '#6B7280',
    fontSize: 14,
  },
  volumeBars: {
    gap: 16,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  barLabel: {
    color: '#6B7280',
    fontSize: 12,
    width: 20,
  },
  barTrack: {
    flex: 1,
    height: 12,
    backgroundColor: '#2A2A2A',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#F5A623',
    borderRadius: 6,
  },
  proCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  proContentBlur: {
    padding: 20,
    opacity: 0.3,
  },
  proTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  proSubtitle: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 16,
  },
  chartMock: {
    height: 120,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
  },
  proOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  lockIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  proOverlayTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  proOverlaySubtitle: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 24,
  },
  proButton: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#F5A623',
    alignItems: 'center',
  },
  proButtonText: {
    color: '#F5A623',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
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
