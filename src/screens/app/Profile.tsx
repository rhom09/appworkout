import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Settings, ChevronRight, Zap, CreditCard, LogOut, ShieldCheck, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';

export default function Profile({ navigation }: any) {
  const { user, logout, isPro } = useAuth();

  const handleManageSubscription = async () => {
    try {
      const response = await api.post('/billing/portal');
      Alert.alert('Redirecionando', 'Você será levado ao portal do Stripe.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar o portal de cobrança.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Perfil</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings size={24} color={COLORS.text_header} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          
          <View style={[styles.planBadge, isPro ? styles.planBadgePro : styles.planBadgeFree]}>
            {isPro && <Zap size={14} color={COLORS.bg_primary} style={{ marginRight: 4 }} fill={COLORS.bg_primary} />}
            <Text style={[styles.planBadgeText, isPro ? styles.planBadgeTextPro : styles.planBadgeTextFree]}>
              {isPro ? 'PRO ⚡' : 'FREE'}
            </Text>
          </View>
          {isPro && <Text style={styles.expiryText}>Assinatura ativa até 12/12/2024</Text>}
        </View>

        {!isPro ? (
          <TouchableOpacity 
            style={styles.upgradeCard}
            onPress={() => navigation.navigate('Upgrade')}
          >
            <View style={styles.upgradeContent}>
              <Text style={styles.upgradeTitle}>Faça upgrade para Pro</Text>
              <View style={styles.benefitList}>
                <Text style={styles.benefitItem}>• AI ilimitada</Text>
                <Text style={styles.benefitItem}>• Histórico completo</Text>
                <Text style={styles.benefitItem}>• Sem anúncios</Text>
              </View>
              <View style={styles.upgradeButton}>
                <Text style={styles.upgradeButtonText}>VER PLANOS</Text>
              </View>
            </View>
            <Zap size={48} color={COLORS.primary} style={styles.upgradeIcon} fill={COLORS.primary} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={styles.manageCard}
            onPress={handleManageSubscription}
          >
            <CreditCard size={24} color={COLORS.primary} />
            <Text style={styles.manageText}>Gerenciar assinatura</Text>
            <ChevronRight size={20} color={COLORS.text_muted} />
          </TouchableOpacity>
        )}

        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <ShieldCheck size={20} color={COLORS.text_muted} />
            <Text style={styles.menuItemText}>Privacidade e Segurança</Text>
            <ChevronRight size={20} color={COLORS.text_muted} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={logout}>
            <LogOut size={20} color={COLORS.danger} />
            <Text style={[styles.menuItemText, { color: COLORS.danger }]}>Sair da conta</Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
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
  settingsButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 24,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    ...TYPOGRAPHY.h1,
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.bg_primary,
  },
  userName: {
    ...TYPOGRAPHY.h1,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  userEmail: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.text_body,
    marginBottom: 16,
  },
  planBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  planBadgePro: {
    backgroundColor: COLORS.primary,
  },
  planBadgeFree: {
    backgroundColor: COLORS.bg_elevated,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  planBadgeText: {
    ...TYPOGRAPHY.label,
    fontSize: 12,
    fontWeight: '800',
  },
  planBadgeTextPro: {
    color: COLORS.bg_primary,
  },
  planBadgeTextFree: {
    color: COLORS.text_muted,
  },
  expiryText: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.text_muted,
  },
  upgradeCard: {
    ...COMPONENTS.card,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: COLORS.primary,
    marginBottom: 32,
  },
  upgradeContent: {
    flex: 1,
  },
  upgradeTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  benefitList: {
    marginBottom: 20,
  },
  benefitItem: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 13,
    marginBottom: 4,
  },
  upgradeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  upgradeButtonText: {
    ...TYPOGRAPHY.label,
    color: COLORS.bg_primary,
    fontWeight: '800',
    fontSize: 12,
  },
  upgradeIcon: {
    marginLeft: 16,
    opacity: 0.8,
  },
  manageCard: {
    ...COMPONENTS.card,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginBottom: 32,
  },
  manageText: {
    ...TYPOGRAPHY.body,
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 16,
    color: COLORS.text_header,
  },
  menuSection: {
    ...COMPONENTS.card,
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemText: {
    ...TYPOGRAPHY.body,
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 16,
    color: COLORS.text_header,
  },
});
