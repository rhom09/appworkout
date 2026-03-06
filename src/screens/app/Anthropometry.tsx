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
import api from '../../services/api';

export default function Anthropometry({ navigation }: any) {
  const [measurements, setMeasurements] = useState({
    weight: '',
    height: '',
    hip: '',
    abdomen: '',
    shoulder: '',
    arm_left: '',
    arm_right: '',
    thigh_left: '',
    thigh_right: '',
  });

  const handleSave = async () => {
    try {
      // await api.post('/anthropometry', measurements); // Comentado para preview
      Alert.alert('Sucesso', 'Medidas salvas com sucesso!');
    } catch (error: any) {
      Alert.alert('Erro', 'Não foi possível salvar as medidas.');
    }
  };

  const MeasureField = ({ label, value, field }: { label: string; value: string; field: string }) => (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(val) => setMeasurements((prev) => ({ ...prev, [field]: val }))}
          keyboardType="numeric"
          placeholder="00.0"
          placeholderTextColor="#4B5563"
        />
        <TouchableOpacity
          style={styles.chartButton}
          onPress={() => navigation.navigate('MeasureChart', { measure: label })}
        >
          <Text style={styles.chartIcon}>📈</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Antropometria</Text>
        </header>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Medidas Básicas</Text>
            <MeasureField label="Peso (kg)" value={measurements.weight} field="weight" />
            <MeasureField label="Altura (cm)" value={measurements.height} field="height" />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Circunferências (cm)</Text>
            <View style={styles.fieldsGrid}>
              <MeasureField label="Quadril" value={measurements.hip} field="hip" />
              <MeasureField label="Abdômen" value={measurements.abdomen} field="abdomen" />
              <MeasureField label="Ombro" value={measurements.shoulder} field="shoulder" />
              <MeasureField label="Braço Esquerdo" value={measurements.arm_left} field="arm_left" />
              <MeasureField label="Braço Direito" value={measurements.arm_right} field="arm_right" />
              <MeasureField label="Coxa Esq" value={measurements.thigh_left} field="thigh_left" />
              <MeasureField label="Coxa Dir" value={measurements.thigh_right} field="thigh_right" />
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>SALVAR</Text>
          </TouchableOpacity>
        </View>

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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 24,
    top: 56,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 6,
    paddingLeft: 4,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    height: 36,
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    color: '#FFFFFF',
    fontSize: 14,
    paddingHorizontal: 12,
  },
  chartButton: {
    width: 36,
    height: 36,
    backgroundColor: '#F5A623',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartIcon: {
    fontSize: 18,
  },
  fieldsGrid: {
    gap: 0,
  },
  footer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'rgba(17, 17, 17, 0.9)',
  },
  saveButton: {
    height: 50,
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
