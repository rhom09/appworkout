import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Lock, Zap } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../theme';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

interface PlanGateProps {
  children: React.ReactNode;
  feature: string;
}

export default function PlanGate({ children, feature }: PlanGateProps) {
  const { isPro } = useAuth();
  const navigation = useNavigation<any>();

  if (isPro) return <>{children}</>;

  return (
    <View style={styles.container}>
      <View style={styles.blurContainer}>
        {children}
        <View style={styles.overlay} />
      </View>
      
      <View style={styles.lockContent}>
        <View style={styles.lockIcon}>
          <Lock size={24} color={COLORS.bg_primary} />
        </View>
        <Text style={styles.title}>Recurso Pro</Text>
        <Text style={styles.description}>
          O {feature} está disponível apenas para assinantes do plano Pro.
        </Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('Upgrade')}
        >
          <Zap size={16} color={COLORS.bg_primary} style={{ marginRight: 8 }} fill={COLORS.bg_primary} />
          <Text style={styles.buttonText}>Desbloquear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 12,
    minHeight: 200,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  blurContainer: {
    flex: 1,
    opacity: 0.1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.bg_primary,
    opacity: 0.6,
  },
  lockContent: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    zIndex: 10,
  },
  lockIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    ...COMPONENTS.buttonPrimary,
    height: 48,
    paddingHorizontal: 24,
    flexDirection: 'row',
  },
  buttonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
    fontSize: 14,
  },
});
