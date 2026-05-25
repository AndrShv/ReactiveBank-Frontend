import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BalanceCard } from '@/src/components/fintech/BalanceCard';
import { CryptoAssetCard } from '@/src/components/fintech/CryptoAssetCard';
import { GlassCard } from '@/src/components/fintech/GlassCard';
import { InsightCard } from '@/src/components/fintech/InsightCard';
import { MiniLineChart } from '@/src/components/fintech/MiniLineChart';
import { QuickActions } from '@/src/components/fintech/QuickActions';
import { SectionHeader } from '@/src/components/fintech/SectionHeader';
import { TransactionCard } from '@/src/components/fintech/TransactionCard';
import { insights, recentTransactions } from '@/src/constants/finance-data';
import { useFinanceDashboard } from '@/src/hooks/use-finance-dashboard';
import { pushRoute } from '@/src/services/navigation';
import { useAuthStore } from '@/src/store/auth-store';
import { palette, radii, shadow, spacing } from '@/src/theme/tokens';

export function HomeDashboardScreen() {
  const { data: assets = [] } = useFinanceDashboard();
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const greeting = user?.name ? `Good evening, ${user.name}` : 'Good evening';

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={[palette.background, '#101A34', palette.background] as const} style={StyleSheet.absoluteFill} />
      <View style={styles.backgroundGlowOne} />
      <View style={styles.backgroundGlowTwo} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.subtitle}>{token ? 'Your profile is connected to localhost:8082.' : 'Sign in to connect your banking profile.'}</Text>
          </View>
          <Pressable onPress={() => pushRoute(token ? '/account' : '/login')} style={styles.avatar}>
            <Ionicons name="person-circle" size={34} color={token ? palette.cyan : palette.textMuted} />
            <View style={[styles.onlineDot, token ? styles.onlineDotActive : styles.onlineDotInactive]} />
          </Pressable>
        </View>

        <BalanceCard />

        <View style={styles.actionsWrap}>
          <QuickActions />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Crypto portfolio" action="Live" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {assets.map((asset) => (
              <CryptoAssetCard asset={asset} key={asset.symbol} />
            ))}
          </ScrollView>
        </View>

        <GlassCard style={styles.analyticsCard} intensity={24}>
          <View style={styles.analyticsTop}>
            <View>
              <Text style={styles.analyticsLabel}>Monthly analytics</Text>
              <Text style={styles.analyticsValue}>$12,840</Text>
              <Text style={styles.analyticsCaption}>Income tracked across 9 accounts</Text>
            </View>
            <View style={styles.growthPill}>
              <Ionicons name="trending-up" size={14} color={palette.green} />
              <Text style={styles.growthText}>+24%</Text>
            </View>
          </View>
          <View style={styles.chartRow}>
            <MiniLineChart width={176} height={82} />
            <View style={styles.chartStats}>
              <Text style={styles.chartStatLabel}>Spend limit</Text>
              <Text style={styles.chartStatValue}>68%</Text>
              <Text style={styles.chartStatLabel}>Left this month</Text>
              <Text style={styles.chartStatValue}>$2,730</Text>
            </View>
          </View>
        </GlassCard>

        <View style={styles.section}>
          <SectionHeader title="Financial insights" />
          <View style={styles.insightGrid}>
            {insights.map((insight) => (
              <InsightCard insight={insight} key={insight.title} />
            ))}
          </View>
        </View>

        <GlassCard style={styles.aiCard} intensity={30}>
          <View style={styles.aiIcon}>
            <Ionicons name="sparkles" size={22} color={palette.cyan} />
          </View>
          <View style={styles.aiCopy}>
            <Text style={styles.aiTitle}>AI financial insight</Text>
            <Text style={styles.aiText}>
              Move $620 from checking into Vault X today to keep your savings rate above 30% while covering upcoming subscriptions.
            </Text>
          </View>
        </GlassCard>

        <View style={styles.section}>
          <SectionHeader title="Upcoming activity" action="View all" />
          <View style={styles.transactionList}>
            {recentTransactions.map((transaction) => (
              <TransactionCard transaction={transaction} key={transaction.id} />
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
  backgroundGlowOne: {
    position: 'absolute',
    top: 76,
    right: -74,
    width: 184,
    height: 184,
    borderRadius: 92,
    backgroundColor: 'rgba(124, 58, 237, 0.2)',
  },
  backgroundGlowTwo: {
    position: 'absolute',
    top: 306,
    left: -62,
    width: 136,
    height: 136,
    borderRadius: 68,
    backgroundColor: 'rgba(34, 211, 238, 0.13)',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 116,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 18,
    marginBottom: 22,
  },
  greeting: {
    color: palette.text,
    fontSize: 26,
    fontWeight: '900',
  },
  subtitle: {
    marginTop: 6,
    color: palette.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  avatar: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    ...shadow.card,
  },
  avatarText: {
    color: palette.text,
    fontSize: 20,
    fontWeight: '900',
  },
  onlineDot: {
    position: 'absolute',
    right: 3,
    bottom: 4,
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: palette.card,
  },
  onlineDotActive: {
    backgroundColor: palette.green,
  },
  onlineDotInactive: {
    backgroundColor: palette.textMuted,
  },
  actionsWrap: {
    marginTop: spacing.lg,
  },
  section: {
    marginTop: spacing.xl,
  },
  horizontalList: {
    gap: 12,
    paddingRight: 20,
  },
  analyticsCard: {
    marginTop: spacing.xl,
    padding: 18,
  },
  analyticsTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  analyticsLabel: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  analyticsValue: {
    marginTop: 7,
    color: palette.text,
    fontSize: 30,
    fontWeight: '900',
  },
  analyticsCaption: {
    marginTop: 6,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  growthPill: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(52, 211, 153, 0.13)',
    paddingHorizontal: 11,
  },
  growthText: {
    color: palette.green,
    fontSize: 12,
    fontWeight: '900',
  },
  chartRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  chartStats: {
    flex: 1,
    alignItems: 'flex-end',
  },
  chartStatLabel: {
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  chartStatValue: {
    marginTop: 4,
    marginBottom: 10,
    color: palette.text,
    fontSize: 17,
    fontWeight: '900',
  },
  insightGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  aiCard: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    gap: 14,
    padding: 16,
  },
  aiIcon: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: 'rgba(34, 211, 238, 0.12)',
  },
  aiCopy: {
    flex: 1,
  },
  aiTitle: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '900',
  },
  aiText: {
    marginTop: 7,
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
  },
  transactionList: {
    gap: 10,
  },
});
