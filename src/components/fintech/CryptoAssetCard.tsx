import { Ionicons } from '@expo/vector-icons';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { GlassCard } from '@/src/components/fintech/GlassCard';
import { palette, radii } from '@/src/theme/tokens';
import type { CryptoAsset } from '@/src/types/finance';

export function CryptoAssetCard({ asset, style }: { asset: CryptoAsset; style?: StyleProp<ViewStyle> }) {
  return (
    <GlassCard style={[styles.card, style]} intensity={22}>
      <View style={[styles.badge, { backgroundColor: `${asset.accent}22` }]}>
        <Text style={[styles.symbol, { color: asset.accent }]}>{asset.symbol}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{asset.name}</Text>
        <Text style={styles.amount}>{asset.amount}</Text>
      </View>
      <View style={styles.valueBlock}>
        <Text style={styles.value}>{asset.value}</Text>
        <View style={styles.changeRow}>
          <Ionicons name="trending-up" size={13} color={palette.green} />
          <Text style={styles.change}>{asset.change}</Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 184,
    padding: 14,
  },
  badge: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.sm,
  },
  symbol: {
    fontSize: 13,
    fontWeight: '900',
  },
  content: {
    marginTop: 14,
  },
  name: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
  },
  amount: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  valueBlock: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
  },
  value: {
    color: palette.white,
    fontSize: 17,
    fontWeight: '900',
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  change: {
    color: palette.green,
    fontSize: 12,
    fontWeight: '800',
  },
});
