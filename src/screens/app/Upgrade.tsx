import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { COLORS } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api';

export default function Upgrade({ navigation }: any) {
  const { isPro, user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (priceId: string) => {
    setLoading(priceId);
    try {
      // await api.post('/billing/checkout', { price_id: priceId }); // Comentado para preview
      Alert.alert('Redirecionando', 'Você será levado ao checkout do Stripe.');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível iniciar o checkout.');
    } finally {
      setLoading(null);
    }
  };

  const PlanCard = ({ title, price, period, benefits, isPopular, isAnnual, priceId, isFree }: any) => (
    <View style={[styles.planCard, isAnnual && styles.planCardAnnual]}>
      {isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularBadgeText}>⭐ MAIS POPULAR</Text>
        </View>
      )}

      <View style={styles.planHeader}>
        <View>
          <View style={styles.badgeRow}>
            <View style={[styles.typeBadge, isFree ? styles.freeBadge : styles.proBadge]}>
              <Text style={[styles.typeBadgeText, isFree ? styles.freeBadgeText : styles.proBadgeText]}>
                {isFree ? 'GRÁTIS' : 'PRO'}
              </Text>
            </View>
            {isAnnual && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountBadgeText}>33% OFF</Text>
              </View>
            )}
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.planPrice, !isFree && styles.proPriceText]}>{price}</Text>
            {period && <Text style={styles.planPeriod}>{period}</Text>}
          </View>
          {isAnnual && <Text style={styles.monthlyNote}>Equivalente a R$ 13,33/mês</Text>}
        </View>
      </View>

      <View style={styles.benefitList}>
        {benefits.map((b: any, i: number) => (
          <View key={i} style={styles.benefitItem}>
            <Text style={[styles.checkIcon, b.included ? styles.checkActive : styles.checkDisabled]}>
              {b.included ? '✓' : '✕'}
            </Text>
            <Text style={[styles.benefitText, !b.included && styles.benefitTextDisabled]}>
              {b.text}
            </Text>
          </View>
        ))}
      </View>

      {!isFree ? (
        <TouchableOpacity
          style={[styles.ctaButton, isAnnual ? styles.ctaButtonAnnual : styles.ctaButtonMonthly]}
          onPress={() => handleCheckout(priceId)}
          disabled={!!loading}
        >
          {loading === priceId ? (
            <ActivityIndicator color={isAnnual ? '#111111' : '#F5A623'} />
          ) : (
            <Text style={[styles.ctaButtonText, isAnnual && styles.ctaButtonTextAnnual]}>
              ASSINAR {isAnnual ? 'ANUAL' : 'MENSAL'}
            </Text>
          )}
        </TouchableOpacity>
      ) : (
        <View style={styles.currentPlanBtn}>
          <Text style={styles.currentPlanText}>PLANO ATUAL</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mobileContainer}>
        <header style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Escolha seu plano</Text>
        </header>

        <View style={styles.introSection}>
          <Text style={styles.introText}>
            Desbloqueie análises avançadas, IA ilimitada e zero anúncios.
          </Text>
        </View>

        <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
          <PlanCard
            title="Free"
            price="R$ 0,00"
            isFree={true}
            benefits={[
              { text: '4 templates de treino', included: true },
              { text: '1 consulta IA / dia', included: true },
              { text: '7 dias de histórico', included: true },
              { text: 'Análises avançadas', included: false },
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
              { text: 'IA ilimitada', included: true },
              { text: 'Histórico completo', included: true },
              { text: 'Análises e gráficos', included: true },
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
              { text: 'IA ilimitada', included: true },
              { text: 'Histórico completo', included: true },
              { text: 'Análises e gráficos', included: true },
            ]}
          />
          <View style={{ height: 40 }} />
        </ScrollView>

        <footer style={styles.footer}>
          <Text style={styles.footerText}>Cancele quando quiser. Sem fidelidade.</Text>
        </footer>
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
    paddingTop: 48,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 24,
    top: 48,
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
  introSection: {
    paddingHorizontal: 32,
    marginBottom: 24,
  },
  introText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 14,
    lineHeight: 20,
  },
  main: {
    flex: 1,
    paddingHorizontal: 24,
  },
  planCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    marginBottom: 24,
    position: 'relative',
  },
  planCardAnnual: {
    borderColor: '#F5A623',
    borderWidth: 2,
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: '50%',
    marginLeft: -60,
    width: 120,
    backgroundColor: '#F5A623',
    paddingVertical: 4,
    borderRadius: 999,
    alignItems: 'center',
    shadowColor: '#F5A623',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  popularBadgeText: {
    color: '#111111',
    fontSize: 10,
    fontWeight: '800',
  },
  planHeader: {
    marginBottom: 16,
    marginTop: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  freeBadge: {
    backgroundColor: '#2A2A2A',
  },
  proBadge: {
    backgroundColor: 'rgba(245, 166, 35, 0.2)',
  },
  typeBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  freeBadgeText: {
    color: '#6B7280',
  },
  proBadgeText: {
    color: '#F5A623',
  },
  discountBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  proPriceText: {
    color: '#F5A623',
  },
  planPeriod: {
    fontSize: 14,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  monthlyNote: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  benefitList: {
    gap: 12,
    marginBottom: 24,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkIcon: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkActive: {
    color: '#10B981',
  },
  checkDisabled: {
    color: '#6B7280',
  },
  benefitText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  benefitTextDisabled: {
    color: '#6B7280',
    opacity: 0.5,
  },
  ctaButton: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonMonthly: {
    borderWidth: 1,
    borderColor: '#F5A623',
  },
  ctaButtonAnnual: {
    backgroundColor: '#F5A623',
  },
  ctaButtonText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#F5A623',
  },
  ctaButtonTextAnnual: {
    color: '#111111',
  },
  currentPlanBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentPlanText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1,
  },
  footer: {
    paddingBottom: 40,
    paddingTop: 16,
    alignItems: 'center',
  },
  footerText: {
    color: '#6B7280',
    fontSize: 12,
  },
});
