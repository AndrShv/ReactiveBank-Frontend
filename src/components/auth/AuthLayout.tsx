import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard } from '@/src/components/fintech/GlassCard';
import { pushRoute, replaceRoute } from '@/src/services/navigation';
import { palette, spacing } from '@/src/theme/tokens';

type AuthLayoutProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  footerText?: string;
  footerAction?: string;
  footerHref?: string;
}>;

export function AuthLayout({ children, footerAction, footerHref, footerText, icon, subtitle, title }: AuthLayoutProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={[palette.background, '#111B34', palette.background] as const} style={StyleSheet.absoluteFill} />
      <View style={styles.backgroundGlowOne} />
      <View style={styles.backgroundGlowTwo} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Pressable onPress={() => replaceRoute('/')} style={styles.backButton}>
            <Ionicons name="chevron-back" size={20} color={palette.text} />
          </Pressable>

          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Ionicons name={icon} size={26} color={palette.cyan} />
            </View>
            <View>
              <Text style={styles.brand}>ReactiveBank</Text>
              <Text style={styles.brandCaption}>Secure client portal</Text>
            </View>
          </View>

          <GlassCard style={styles.card} intensity={30}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
            <View style={styles.form}>{children}</View>
          </GlassCard>

          {footerText && footerAction && footerHref ? (
            <View style={styles.footer}>
              <Text style={styles.footerText}>{footerText}</Text>
              <Pressable onPress={() => pushRoute(footerHref)} hitSlop={10}>
                <Text style={styles.footerLink}>{footerAction}</Text>
              </Pressable>
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  keyboardView: {
    flex: 1,
  },
  backgroundGlowOne: {
    position: 'absolute',
    top: 68,
    right: -78,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(124, 58, 237, 0.2)',
  },
  backgroundGlowTwo: {
    position: 'absolute',
    bottom: 110,
    left: -74,
    width: 154,
    height: 154,
    borderRadius: 77,
    backgroundColor: 'rgba(34, 211, 238, 0.13)',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  backButton: {
    position: 'absolute',
    top: 22,
    left: 20,
    zIndex: 2,
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.glassStrong,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: spacing.lg,
  },
  logo: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(34, 211, 238, 0.1)',
  },
  brand: {
    color: palette.text,
    fontSize: 22,
    fontWeight: '900',
  },
  brandCaption: {
    marginTop: 4,
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    padding: 20,
  },
  title: {
    color: palette.text,
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    marginTop: 8,
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  form: {
    marginTop: spacing.lg,
    gap: 13,
  },
  footer: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 7,
  },
  footerText: {
    color: palette.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
  footerLink: {
    color: palette.cyan,
    fontSize: 14,
    fontWeight: '900',
  },
});
