import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useFinanceStore } from '@/src/store/finance-store';
import { palette, radii, shadow } from '@/src/theme/tokens';

export function BalanceCard() {
  const hiddenBalance = useFinanceStore((state) => state.hiddenBalance);
  const toggleHiddenBalance = useFinanceStore((state) => state.toggleHiddenBalance);
  const float = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(
      withTiming(1, { duration: 3600, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [float]);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -4 * float.value }, { scale: 1 + float.value * 0.01 }],
  }));

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: 18 * float.value }, { translateY: -12 * float.value }],
    opacity: 0.54 + float.value * 0.18,
  }));

  return (
    <Animated.View style={[styles.wrap, animatedCardStyle]}>
      <LinearGradient
        colors={['#3B82F6', '#7C3AED', '#0F172A'] as const}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}>
        <Animated.View style={[styles.orb, styles.orbOne, orbStyle]} />
        <View style={[styles.orb, styles.orbTwo]} />

        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>Total balance</Text>
            <Text style={styles.balance}>{hiddenBalance ? '$••••••' : '$48,392.80'}</Text>
          </View>
          <Pressable onPress={toggleHiddenBalance} style={styles.iconButton}>
            <Ionicons name={hiddenBalance ? 'eye-off' : 'eye'} size={20} color={palette.white} />
          </Pressable>
        </View>

        <View style={styles.cardNumberRow}>
          <Text style={styles.cardNumber}>•••• 4829</Text>
          <Text style={styles.cardType}>Nova Black</Text>
        </View>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.metaLabel}>Portfolio growth</Text>
            <Text style={styles.metaValue}>+18.6% this month</Text>
          </View>
          <View style={styles.chip}>
            <Ionicons name="sparkles" size={15} color={palette.cyan} />
            <Text style={styles.chipText}>AI optimized</Text>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    ...shadow.glowBlue,
  },
  card: {
    minHeight: 224,
    overflow: 'hidden',
    borderRadius: radii.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(34, 211, 238, 0.28)',
  },
  orbOne: {
    width: 168,
    height: 168,
    top: -58,
    right: -44,
  },
  orbTwo: {
    width: 118,
    height: 118,
    bottom: -42,
    left: -24,
    backgroundColor: 'rgba(236, 72, 153, 0.22)',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  eyebrow: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  balance: {
    marginTop: 8,
    color: palette.white,
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: 0,
  },
  iconButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  cardNumberRow: {
    marginTop: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardNumber: {
    color: palette.text,
    fontSize: 17,
    fontWeight: '700',
  },
  cardType: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 13,
    fontWeight: '700',
  },
  bottomRow: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 16,
  },
  metaLabel: {
    color: 'rgba(255,255,255,0.62)',
    fontSize: 12,
    fontWeight: '600',
  },
  metaValue: {
    marginTop: 5,
    color: palette.white,
    fontSize: 16,
    fontWeight: '800',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
});
