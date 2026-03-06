import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { COLORS } from '../../theme';

const { width } = Dimensions.get('window');

export default function PostWorkoutFeedback({ navigation }: any) {
  const [pse, setPse] = useState(7);
  const [notes, setNotes] = useState('');

  const getPseLabel = (value: number) => {
    if (value <= 2) return 'Muito Fácil';
    if (value <= 4) return 'Fácil';
    if (value <= 6) return 'Moderado';
    if (value <= 8) return 'Bastante cansado';
    return 'Exausto';
  };

  const handleFinish = () => {
    Alert.alert('Sucesso', 'Treino registrado com sucesso!', [
      { text: 'OK', onPress: () => navigation.navigate('Home') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.overlay} />
      <View style={styles.bottomSheet}>
        <View style={styles.dragHandleContainer}>
          <View style={styles.dragHandle} />
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Feedback</Text>
        </View>
        
        <View style={styles.divider} />

        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          showsVerticalScrollIndicator={false}
        >
          {/* Summary Badges */}
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>4 exercícios</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>42 min</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>PSE —</Text>
            </View>
          </View>

          {/* PSE Section */}
          <View style={styles.section}>
            <Text style={styles.label}>NÍVEL DE CANSAÇO</Text>
            <View style={styles.sliderContainer}>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${(pse / 10) * 100}%` }]} />
                <View style={[styles.thumb, { left: `${(pse / 10) * 100}%` }]} />
              </View>
              {/* Invisible touch layer for slider simulation */}
              <View style={styles.sliderTouchLayer}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val) => (
                  <TouchableOpacity
                    key={val}
                    style={styles.touchStep}
                    onPress={() => setPse(val)}
                  />
                ))}
              </View>
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderStepText}>1</Text>
                <Text style={styles.sliderStepText}>5</Text>
                <Text style={styles.sliderStepText}>10</Text>
              </View>
            </View>
            <Text style={styles.pseStatusText}>{getPseLabel(pse)}</Text>
          </View>

          {/* Notes Section */}
          <View style={styles.section}>
            <Text style={styles.label}>COMO FOI? (OPCIONAL)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Descreva como foi o exercício, o que sentiu, etc."
              placeholderTextColor="#6B7280"
              multiline
              value={notes}
              onChangeText={setNotes}
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.submitButton} onPress={handleFinish}>
            <Text style={styles.submitButtonText}>ENVIAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1E1E1E',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    maxHeight: '90%',
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
  },
  dragHandleContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#444444',
    borderRadius: 2,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    backgroundColor: '#2A2A2A',
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 100,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 32,
  },
  badge: {
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  section: {
    marginBottom: 32,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1.2,
    marginBottom: 24,
  },
  sliderContainer: {
    paddingHorizontal: 8,
    height: 40,
    justifyContent: 'center',
  },
  track: {
    height: 6,
    backgroundColor: '#2A2A2A',
    borderRadius: 3,
    position: 'relative',
  },
  fill: {
    height: '100%',
    backgroundColor: '#F5A623',
    borderRadius: 3,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    top: -7,
    marginLeft: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  sliderTouchLayer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
  },
  touchStep: {
    flex: 1,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  sliderStepText: {
    fontSize: 11,
    color: '#6B7280',
  },
  pseStatusText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 15,
    fontWeight: '500',
    marginTop: 16,
  },
  notesInput: {
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#2A2A2A',
    borderRadius: 10,
    color: '#FFFFFF',
    fontSize: 14,
    padding: 16,
    height: 100,
    textAlignVertical: 'top',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    backgroundColor: '#1E1E1E',
  },
  submitButton: {
    height: 56,
    backgroundColor: '#F5A623',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#111111',
    fontSize: 16,
    fontWeight: '700',
  },
});
