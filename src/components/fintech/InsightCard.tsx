import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radii } from '@/src/theme/tokens';
import type { Insight } from '@/src/types/finance';

export function InsightCard({ insight }: { insight: Insight }) {
  const color = insight.trend === 'up' ? palette.green : insight.trend === 'down' ? palette.cyan : palette.amber;
  const icon = insight.trend === 'up' ? 'arrow-up' : insight.trend === 'down' ? 'arrow-down' : 'calendar';

  return (
    <View style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: `${color}1f` }]}>
        <Ionicons name={icon} size={17} color={color} />
      </View>
      <Text style={styles.title}>{insight.title}</Text>
      <Text style={styles.value}>{insight.value}</Text>
      <Text style={styles.caption}>{insight.caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 154,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.card,
    padding: 14,
  },
  iconWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  title: {
    marginTop: 13,
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  value: {
    marginTop: 7,
    color: palette.text,
    fontSize: 21,
    fontWeight: '900',
  },
  caption: {
    marginTop: 6,
    color: palette.textMuted,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '600',
  },
});
