import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { COLORS } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';

export default function Profile({ navigation }: any) {
  const { user, logout, isPro } = useAuth();

  const handleManageSubscription = async () => {
    try {
      // const response = await api.post('/billing/portal'); // Comentado para preview
      Alert.alert('Redirecionando', 'Você será levado ao portal do Stripe.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar o portal de cobrança.');
    }
  };

  const MenuItem = ({ label, icon, onPress, isDanger }: any) => (
    <TouchableOpacity
      style={[styles.menuItem, isDanger && styles.menuItemDanger]}
      onPress={onPress}
    >
      <Text style={[styles.menuItemText, isDanger && styles.menuItemTextDanger]}>{label}</Text>
      {!isDanger && <Text style={styles.chevron}>›</Text>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <Text style={styles.headerTitle}>Perfil</Text>
        </header>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          {/* User Info Card */}
          <View style={styles.userCard}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || 'LB'}
                </Text>
              </View>
              <TouchableOpacity style={styles.cameraBtn}>
                <Text style={styles.cameraIcon}>📷</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.userInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.userName}>{user?.name || 'Usuário'}</Text>
                <View style={styles.planBadge}>
                  <Text style={styles.planBadgeText}>{isPro ? 'PRO' : 'FREE'}</Text>
                </View>
              </View>
              <Text style={styles.userEmail}>{user?.email || 'email@exemplo.com'}</Text>
            </View>
          </View>

          {/* Upgrade Section */}
          {!isPro && (
            <View style={styles.upgradeSection}>
              <Text style={styles.upgradeTitle}>Faça upgrade para Pro</Text>
              <View style={styles.benefitList}>
                <View style={styles.benefitItem}>
                  <Text style={styles.checkIcon}>✓</Text>
                  <Text style={styles.benefitText}>Treinos personalizados ilimitados</Text>
                </View>
                <View style={styles.benefitItem}>
                  <Text style={styles.checkIcon}>✓</Text>
                  <Text style={styles.benefitText}>Análise de progresso avançada</Text>
                </View>
                <View style={styles.benefitItem}>
                  <Text style={styles.checkIcon}>✓</Text>
                  <Text style={styles.benefitText}>Suporte prioritário 24/7</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.upgradeBtn}
                onPress={() => navigation.navigate('Upgrade')}
              >
                <Text style={styles.upgradeBtnText}>VER PLANOS</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Menu Section */}
          <View style={styles.menuSection}>
            <MenuItem label="Editar perfil" />
            <MenuItem label="Notificações" />
            <MenuItem label="Privacidade" />
            <MenuItem label="Sobre o app" />
            {isPro && <MenuItem label="Gerenciar assinatura" onPress={handleManageSubscription} />}
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutBtnText}>Sair da conta</Text>
          </TouchableOpacity>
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
  userCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F5A623',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#111111',
    fontSize: 20,
    fontWeight: '700',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1E1E1E',
  },
  cameraIcon: {
    fontSize: 10,
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  planBadge: {
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  planBadgeText: {
    color: '#9CA3AF',
    fontSize: 10,
    fontWeight: '700',
  },
  userEmail: {
    color: '#6B7280',
    fontSize: 14,
  },
  upgradeSection: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 3,
    borderLeftColor: '#F5A623',
    marginBottom: 32,
  },
  upgradeTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  benefitList: {
    gap: 8,
    marginBottom: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkIcon: {
    color: '#F5A623',
    fontSize: 14,
    fontWeight: 'bold',
  },
  benefitText: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  upgradeBtn: {
    backgroundColor: '#F5A623',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  upgradeBtnText: {
    color: '#111111',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  menuSection: {
    marginBottom: 32,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  menuItemText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },
  chevron: {
    color: '#6B7280',
    fontSize: 18,
  },
  logoutBtn: {
    borderWidth: 1,
    borderColor: '#EF4444',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 120,
  },
  logoutBtnText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '600',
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
