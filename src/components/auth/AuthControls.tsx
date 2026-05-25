import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { palette, radii } from '@/src/theme/tokens';

type AuthInputProps = TextInputProps & {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type AuthButtonProps = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
  onPress: () => void;
};

export function AuthInput({ icon, label, style, ...props }: AuthInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <Ionicons name={icon} size={18} color={palette.textMuted} />
        <TextInput
          autoCapitalize="none"
          placeholderTextColor={palette.textMuted}
          selectionColor={palette.cyan}
          style={[styles.input, style]}
          {...props}
        />
      </View>
    </View>
  );
}

export function AuthButton({ icon, loading, onPress, title, variant = 'primary' }: AuthButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isPrimary ? styles.primaryButton : styles.secondaryButton,
        pressed && !loading ? styles.pressed : null,
        loading ? styles.disabled : null,
      ]}>
      <Ionicons name={loading ? 'hourglass' : icon} size={18} color={isPrimary ? palette.background : palette.cyan} />
      <Text style={[styles.buttonText, isPrimary ? styles.primaryText : styles.secondaryText]}>
        {loading ? 'Processing...' : title}
      </Text>
    </Pressable>
  );
}

export function FormMessage({ message, tone }: { message: string; tone: 'error' | 'success' }) {
  if (!message) {
    return null;
  }

  return (
    <View style={[styles.message, tone === 'error' ? styles.errorMessage : styles.successMessage]}>
      <Ionicons name={tone === 'error' ? 'alert-circle' : 'checkmark-circle'} size={17} color={tone === 'error' ? '#FCA5A5' : palette.green} />
      <Text style={[styles.messageText, tone === 'error' ? styles.errorText : styles.successText]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  inputGroup: {
    gap: 7,
  },
  label: {
    color: palette.textSoft,
    fontSize: 12,
    fontWeight: '800',
  },
  inputWrap: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    minWidth: 0,
    color: palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  button: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: radii.md,
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: palette.cyan,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(34, 211, 238, 0.08)',
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.62,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '900',
  },
  primaryText: {
    color: palette.background,
  },
  secondaryText: {
    color: palette.cyan,
  },
  message: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderRadius: radii.sm,
    padding: 12,
  },
  errorMessage: {
    backgroundColor: 'rgba(248, 113, 113, 0.12)',
  },
  successMessage: {
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
  },
  messageText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  errorText: {
    color: '#FCA5A5',
  },
  successText: {
    color: palette.green,
  },
});
