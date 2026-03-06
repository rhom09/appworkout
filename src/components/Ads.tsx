import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { COLORS } from '../theme';

export const AdBanner = () => {
  const { isPro } = useAuth();

  if (isPro) return null;

  return (
    <View style={styles.bannerContainer}>
      <View style={styles.mockAd}>
        <View style={styles.adBadge}><View style={styles.adBadgeInner} /></View>
        <View style={styles.adContent}>
          <View style={[styles.adLine, { width: '60%' }]} />
          <View style={[styles.adLine, { width: '40%', height: 8 }]} />
        </View>
      </View>
    </View>
  );
};

export const showInterstitial = (isPro: boolean) => {
  if (isPro) return;
  
  console.log('Exibindo anúncio Interstitial...');
};

const styles = StyleSheet.create({
  bannerContainer: {
    height: 60,
    width: '100%',
    backgroundColor: COLORS.bg_elevated,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  mockAd: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  adBadge: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.bg_primary,
    borderRadius: 4,
    padding: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  adBadgeInner: {
    flex: 1,
    backgroundColor: COLORS.text_muted,
    opacity: 0.3,
    borderRadius: 2,
  },
  adContent: {
    flex: 1,
    gap: 6,
  },
  adLine: {
    height: 12,
    backgroundColor: COLORS.text_muted,
    opacity: 0.2,
    borderRadius: 2,
  },
});
