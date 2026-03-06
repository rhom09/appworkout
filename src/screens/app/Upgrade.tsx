import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { ChevronLeft, Check, X, Zap, Star, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';

export default function Upgrade({ navigation }: any) {
  const { isPro, user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (priceId: string) => {
    setLoading(priceId);
    try {
      const response = await api.post('/billing/checkout', { price_id: priceId });
      Alert.alert('Redirecionando', 'Você será levado ao checkout do Stripe.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível iniciar o checkout.');
    } finally {
      setLoading(null);
    }
  };

  const handlePortal = async () => {
    setLoading('portal');
    try {
      const response = await api.post('/billing/portal');
      Alert.alert('Redirecionando', 'Você será levado ao portal de assinatura.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível acessar o portal.');
    } finally {
      setLoading(null);
    }
  };

  const PlanCard = ({ title, price, period, benefits, isPopular, isAnnual, priceId }: any) => (
    <View style={[
      styles.planCard, 
      isAnnual && styles.planCardAnnual,
      !isAnnual && !priceId && styles.planCardFree
    ]}>
      {isPopular && (
        <View style={styles.popularBadge}>
          <Star size={10} color={COLORS.bg_primary} fill={COLORS.bg_primary} />
          <Text style={styles.popularBadgeText}>MAIS POPULAR</Text>
        </View>
      )}
      
      {isAnnual && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountBadgeText}>33% OFF</Text>
        </View>
      )}

      <Text style={styles.planTitle}>{title}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.planPrice}>{price}</Text>
        {period && <Text style={styles.planPeriod}>{period}</Text>}
      </View>
      
      {isAnnual && <Text style={styles.monthlyEquivalent}>R$ 13,33/mês</Text>}

      <View style={styles.benefitList}>
        {benefits.map((b: any, i: number) => (
          <View key={i} style={styles.benefitItem}>
            {b.included ? (
              <Check size={16} color={COLORS.primary} />
            ) : (
              <X size={16} color={COLORS.text_muted} />
            )}
            <Text style={[styles.benefitText, !b.included && styles.benefitTextDisabled]}>
              {b.text}
            </Text>
          </View>
        ))}
      </View>

      {priceId ? (
        <TouchableOpacity 
          style={[styles.ctaButton, isAnnual && styles.ctaButtonAnnual]}
          onPress={() => handleCheckout(priceId)}
          disabled={!!loading}
        >
          {loading === priceId ? (
            <ActivityIndicator color={COLORS.bg_primary} />
          ) : (
            <Text style={styles.ctaButtonText}>ASSINAR AGORA</Text>
          )}
        </TouchableOpacity>
      ) : (
        <View style={styles.currentPlanBadge}>
          <Text style={styles.currentPlanText}>PLANO ATUAL</Text>
        </View>
      )}
    </View>
  );

  if (isPro) {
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
            <Text style={styles.title}>Sua Assinatura</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.proStatusContainer}>
          <View style={styles.proIconContainer}>
            <Zap size={48} color={COLORS.primary} fill={COLORS.primary} />
          </View>
          <Text style={styles.proTitle}>Você é PRO ⚡</Text>
          <Text style={styles.proSubtitle}>Aproveite todos os recursos ilimitados e analytics avançados.</Text>
          <TouchableOpacity 
            style={styles.portalButton}
            onPress={handlePortal}
            disabled={!!loading}
          >
            {loading === 'portal' ? (
              <ActivityIndicator color={COLORS.primary} />
            ) : (
              <Text style={styles.portalButtonText}>Gerenciar assinatura</Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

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
          <Text style={styles.title}>Upgrade</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <PlanCard 
          title="Free"
          price="R$ 0,00"
          benefits={[
            { text: '4 templates de treino', included: true },
            { text: '1 plano com AI', included: true },
            { text: 'Analytics avançados', included: false },
            { text: 'Histórico completo', included: false },
          ]}
        />

        <PlanCard 
          title="Pro Mensal"
          price="R$ 19,90"
          period="/mês"
          priceId="price_monthly"
          benefits={[
            { text: 'Templates ilimitados', included: true },
            { text: 'AI ilimitada', included: true },
            { text: 'Analytics avançados', included: true },
            { text: 'Histórico completo', included: true },
          ]}
        />

        <PlanCard 
          title="Pro Anual"
          price="R$ 159,90"
          period="/ano"
          isPopular={true}
          isAnnual={true}
          priceId="price_yearly"
          benefits={[
            { text: 'Templates ilimitados', included: true },
            { text: 'AI ilimitada', included: true },
            { text: 'Analytics avançados', included: true },
            { text: 'Histórico completo', included: true },
          ]}
        />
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
    gap: 24,
  },
  planCard: {
    ...COMPONENTS.card,
    padding: 24,
    position: 'relative',
  },
  planCardFree: {
    opacity: 0.8,
  },
  planCardAnnual: {
    borderColor: COLORS.primary,
    borderWidth: 2,
    backgroundColor: COLORS.bg_elevated,
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    right: 24,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  popularBadgeText: {
    ...TYPOGRAPHY.label,
    color: COLORS.bg_primary,
    fontSize: 9,
    fontWeight: '800',
  },
  discountBadge: {
    position: 'absolute',
    top: 24,
    right: 24,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountBadgeText: {
    ...TYPOGRAPHY.label,
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
  },
  planTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  planPrice: {
    ...TYPOGRAPHY.h1,
    fontSize: 28,
    fontWeight: '800',
  },
  planPeriod: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.text_muted,
    marginLeft: 4,
  },
  monthlyEquivalent: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 20,
  },
  benefitList: {
    gap: 12,
    marginBottom: 24,
    marginTop: 12,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  benefitText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 14,
  },
  benefitTextDisabled: {
    color: COLORS.text_muted,
    textDecorationLine: 'line-through',
  },
  ctaButton: {
    ...COMPONENTS.buttonPrimary,
  },
  ctaButtonAnnual: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  ctaButtonText: {
    ...COMPONENTS.buttonPrimary.textStyle,
  },
  currentPlanBadge: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
  },
  currentPlanText: {
    ...TYPOGRAPHY.label,
    color: COLORS.text_muted,
    fontSize: 11,
    letterSpacing: 1,
  },
  proStatusContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  proIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.bg_elevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  proTitle: {
    ...TYPOGRAPHY.h1,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 12,
  },
  proSubtitle: {
    ...TYPOGRAPHY.body,
    fontSize: 16,
    color: COLORS.text_body,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  portalButton: {
    ...COMPONENTS.buttonSecondary,
    paddingHorizontal: 32,
  },
  portalButtonText: {
    ...COMPONENTS.buttonSecondary.textStyle,
  },
});
