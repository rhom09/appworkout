import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { ChevronLeft, TrendingUp, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';

export default function Anthropometry({ navigation }: any) {
  const { isPro } = useAuth();
  const [measurements, setMeasurements] = useState({
    weight: '', height: '', hip: '', abdomen: '', shoulder: '', 
    arm_left: '', arm_right: '', thigh_left: '', thigh_right: ''
  });

  const handleSave = async () => {
    try {
      await api.post('/anthropometry', measurements);
      Alert.alert('Sucesso', 'Medidas salvas com sucesso!');
    } catch (error: any) {
      if (error.response?.status === 403) {
        Alert.alert('Limite atingido', 'Limite atingido. Faça upgrade para Pro.');
      } else {
        Alert.alert('Erro', 'Não foi possível salvar as medidas.');
      }
    }
  };

  const MeasureField = ({ label, value, field, unit }: { label: string, value: string, field: string, unit: string }) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label} ({unit})</Text>
      <View style={styles.inputRow}>
        <TextInput 
          style={styles.input}
          value={value}
          onChangeText={(val) => setMeasurements(prev => ({ ...prev, [field]: val }))}
          keyboardType="numeric"
          placeholder="0.0"
          placeholderTextColor={COLORS.text_muted}
        />
        <TouchableOpacity 
          style={styles.chartButton}
          onPress={() => navigation.navigate('MeasureChart', { measure: label, unit })}
        >
          <TrendingUp size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );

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
          <Text style={styles.title}>Antropometria</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Medidas Básicas</Text>
        <MeasureField label="Peso" value={measurements.weight} field="weight" unit="kg" />
        <MeasureField label="Altura" value={measurements.height} field="height" unit="m" />

        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Circunferências</Text>
        <MeasureField label="Quadril" value={measurements.hip} field="hip" unit="cm" />
        <MeasureField label="Abdômen" value={measurements.abdomen} field="abdomen" unit="cm" />
        <MeasureField label="Ombro" value={measurements.shoulder} field="shoulder" unit="cm" />
        <View style={styles.row}>
          <View style={{ flex: 1 }}><MeasureField label="Braço Esq" value={measurements.arm_left} field="arm_left" unit="cm" /></View>
          <View style={{ flex: 1 }}><MeasureField label="Braço Dir" value={measurements.arm_right} field="arm_right" unit="cm" /></View>
        </View>
        <View style={styles.row}>
          <View style={{ flex: 1 }}><MeasureField label="Coxa Esq" value={measurements.thigh_left} field="thigh_left" unit="cm" /></View>
          <View style={{ flex: 1 }}><MeasureField label="Coxa Dir" value={measurements.thigh_right} field="thigh_right" unit="cm" /></View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>SALVAR</Text>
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
    paddingBottom: 120,
  },
  sectionTitle: {
    ...TYPOGRAPHY.label,
    fontSize: 10,
    marginBottom: 16,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldLabel: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    marginBottom: 8,
    color: COLORS.text_body,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    ...COMPONENTS.input,
    flex: 1,
  },
  chartButton: {
    width: 56,
    height: 56,
    backgroundColor: COLORS.bg_elevated,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 24,
    backgroundColor: COLORS.bg_primary,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  saveButton: {
    ...COMPONENTS.buttonPrimary,
  },
  saveButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
  },
});
