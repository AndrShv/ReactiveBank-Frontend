import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CryptoAssetCard } from '@/src/components/fintech/CryptoAssetCard';
import { GlassCard } from '@/src/components/fintech/GlassCard';
import { MiniLineChart } from '@/src/components/fintech/MiniLineChart';
import { SectionHeader } from '@/src/components/fintech/SectionHeader';
import { useFinanceDashboard } from '@/src/hooks/use-finance-dashboard';
import { palette, radii, spacing } from '@/src/theme/tokens';

export default function MarketsScreen() {
  const { data: assets = [] } = useFinanceDashboard();

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={[palette.background, '#111B34', palette.background] as const} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Markets</Text>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Live prices</Text>
          </View>
        </View>

        <GlassCard style={styles.hero} intensity={24}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.label}>AI crypto index</Text>
              <Text style={styles.heroValue}>$34,918</Text>
              <Text style={styles.caption}>Diversified basket across BTC, ETH and SOL.</Text>
            </View>
            <View style={styles.iconWrap}>
              <Ionicons name="analytics" size={24} color={palette.cyan} />
            </View>
          </View>
          <View style={styles.chartWrap}>
            <MiniLineChart width={260} height={96} />
          </View>
        </GlassCard>

        <View style={styles.section}>
          <SectionHeader title="Realtime assets" action="Synced" />
          <View style={styles.assetGrid}>
            {assets.map((asset) => (
              <CryptoAssetCard asset={asset} key={asset.symbol} style={styles.assetCard} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 116,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    color: palette.text,
    fontSize: 30,
    fontWeight: '900',
  },
  livePill: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(34, 211, 238, 0.11)',
    paddingHorizontal: 12,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: palette.green,
  },
  liveText: {
    color: palette.cyan,
    fontSize: 12,
    fontWeight: '800',
  },
  hero: {
    padding: 18,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
  },
  label: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  heroValue: {
    marginTop: 8,
    color: palette.text,
    fontSize: 34,
    fontWeight: '900',
  },
  caption: {
    marginTop: 6,
    maxWidth: 240,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
  },
  iconWrap: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: 'rgba(34, 211, 238, 0.12)',
  },
  chartWrap: {
    marginTop: 20,
    alignItems: 'center',
  },
  section: {
    marginTop: spacing.xl,
  },
  assetGrid: {
    gap: 12,
  },
  assetCard: {
    width: '100%',
  },
});
