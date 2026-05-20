import { BlurView } from 'expo-blur';
import { PropsWithChildren } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { palette, radii, shadow } from '@/src/theme/tokens';

type GlassCardProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  intensity?: number;
}>;

export function GlassCard({ children, style, intensity = 28 }: GlassCardProps) {
  return (
    <BlurView tint="dark" intensity={intensity} experimentalBlurMethod="dimezisBlurView" style={[styles.card, style]}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.glass,
    ...shadow.card,
  },
});
