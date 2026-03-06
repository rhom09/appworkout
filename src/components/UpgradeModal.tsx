import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Zap, Check, X } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../theme';
import { useNavigation } from '@react-navigation/native';

interface UpgradeModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}

export default function UpgradeModal({ visible, onClose, title, subtitle }: UpgradeModalProps) {
  const navigation = useNavigation<any>();

  const handleUpgrade = () => {
    onClose();
    navigation.navigate('Upgrade');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
            <X size={24} color={COLORS.text_muted} />
          </TouchableOpacity>

          <View style={styles.iconContainer}>
            <Zap size={40} color={COLORS.bg_primary} fill={COLORS.bg_primary} />
          </View>

          <Text style={styles.title}>{title || 'Desbloqueie o Pro'}</Text>
          <Text style={styles.subtitle}>
            {subtitle || 'Veja sua evolução completa com o plano Pro.'}
          </Text>

          <View style={styles.benefitList}>
            <View style={styles.benefitItem}>
              <Check size={18} color={COLORS.primary} />
              <Text style={styles.benefitText}>AI ilimitada para treinos</Text>
            </View>
            <View style={styles.benefitItem}>
              <Check size={18} color={COLORS.primary} />
              <Text style={styles.benefitText}>Histórico completo de evolução</Text>
            </View>
            <View style={styles.benefitItem}>
              <Check size={18} color={COLORS.primary} />
              <Text style={styles.benefitText}>Sem anúncios e interrupções</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
            <Text style={styles.upgradeButtonText}>VER PLANOS</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelButtonText}>Agora não</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(17, 17, 17, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    ...COMPONENTS.card,
    padding: 32,
    width: '100%',
    alignItems: 'center',
  },
  closeIcon: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.text_body,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 20,
  },
  benefitList: {
    width: '100%',
    gap: 16,
    marginBottom: 40,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  benefitText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text_header,
  },
  upgradeButton: {
    ...COMPONENTS.buttonPrimary,
    marginBottom: 12,
  },
  upgradeButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
  },
  cancelButton: {
    paddingVertical: 12,
  },
  cancelButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_muted,
    fontSize: 14,
    fontWeight: '600',
  },
});
