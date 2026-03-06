import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';

export default function PostWorkoutFeedback({ navigation }: any) {
  const [pse, setPse] = useState(5);
  const [notes, setNotes] = useState('');

  const getPseLabel = (value: number) => {
    if (value <= 2) return 'Muito Fácil';
    if (value <= 4) return 'Fácil';
    if (value <= 6) return 'Moderado';
    if (value <= 8) return 'Difícil';
    return 'Máximo';
  };

  const handleFinish = () => {
    Alert.alert('Sucesso', 'Treino registrado com sucesso!', [
      { text: 'OK', onPress: () => navigation.navigate('Home') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Feedback</Text>
          
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Resumo das Cargas</Text>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryText}>Supino Reto</Text>
              <Text style={styles.summaryValue}>80kg</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryText}>Crucifixo</Text>
              <Text style={styles.summaryValue}>25kg</Text>
            </View>
          </View>

          <View style={styles.pseContainer}>
            <Text style={styles.label}>Intensidade (PSE 1-10)</Text>
            <View style={styles.sliderWrapper}>
              <View style={styles.sliderTrack}>
                <View style={[styles.sliderFill, { width: `${(pse - 1) * 11.11}%` }]} />
                <View style={[styles.sliderThumb, { left: `${(pse - 1) * 11.11}%` }]} />
              </View>
              <View style={styles.sliderButtons}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => (
                  <TouchableOpacity 
                    key={val} 
                    onPress={() => setPse(val)}
                    style={[styles.pseButton, pse === val && styles.pseButtonActive]}
                  >
                    <Text style={[styles.pseButtonText, pse === val && styles.pseButtonTextActive]}>{val}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <Text style={styles.pseLabel}>{getPseLabel(pse)}</Text>
          </View>

          <View style={styles.notesContainer}>
            <Text style={styles.label}>Notas do Treino</Text>
            <TextInput 
              style={styles.notesInput}
              placeholder="Descreva como foi o exercício..."
              placeholderTextColor={COLORS.text_muted}
              multiline
              numberOfLines={4}
              value={notes}
              onChangeText={setNotes}
            />
          </View>

          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleFinish}
          >
            <Text style={styles.submitButtonText}>Enviar</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(17, 17, 17, 0.8)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: COLORS.bg_primary,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '85%',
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
  content: {
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 32,
  },
  summaryContainer: {
    ...COMPONENTS.card,
    padding: 20,
    marginBottom: 32,
  },
  summaryTitle: {
    ...TYPOGRAPHY.label,
    color: COLORS.text_muted,
    fontSize: 10,
    marginBottom: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 14,
  },
  summaryValue: {
    ...TYPOGRAPHY.h3,
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  pseContainer: {
    marginBottom: 32,
  },
  label: {
    ...TYPOGRAPHY.label,
    fontSize: 12,
    marginBottom: 20,
  },
  sliderWrapper: {
    marginBottom: 16,
  },
  sliderTrack: {
    height: 4,
    backgroundColor: COLORS.bg_elevated,
    borderRadius: 2,
    position: 'relative',
    marginBottom: 24,
    marginHorizontal: 15,
  },
  sliderFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  sliderThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    position: 'absolute',
    top: -8,
    marginLeft: -10,
    borderWidth: 3,
    borderColor: COLORS.bg_primary,
  },
  sliderButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pseButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.bg_elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pseButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pseButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontSize: 12,
    fontWeight: '700',
  },
  pseButtonTextActive: {
    color: COLORS.bg_primary,
  },
  pseLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600',
  },
  notesContainer: {
    marginBottom: 32,
  },
  notesInput: {
    ...COMPONENTS.input,
    height: 120,
    textAlignVertical: 'top',
    paddingTop: 16,
  },
  submitButton: {
    ...COMPONENTS.buttonPrimary,
  },
  submitButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
  },
});
