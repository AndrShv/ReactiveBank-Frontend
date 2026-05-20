import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radii } from '@/src/theme/tokens';
import type { Transaction } from '@/src/types/finance';

export function TransactionCard({ transaction }: { transaction: Transaction }) {
  const positive = transaction.amount.startsWith('+');

  return (
    <View style={styles.row}>
      <View style={styles.iconWrap}>
        <Ionicons name={transaction.icon} size={19} color={positive ? palette.green : palette.cyan} />
      </View>
      <View style={styles.content}>
        <Text style={styles.merchant}>{transaction.merchant}</Text>
        <Text style={styles.meta}>{transaction.category} • {transaction.time}</Text>
      </View>
      <Text style={[styles.amount, positive && styles.positive]}>{transaction.amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: radii.md,
    backgroundColor: palette.backgroundElevated,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  iconWrap: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(34, 211, 238, 0.1)',
  },
  content: {
    flex: 1,
  },
  merchant: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '800',
  },
  meta: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  amount: {
    color: palette.text,
    fontSize: 15,
    fontWeight: '900',
  },
  positive: {
    color: palette.green,
  },
});
