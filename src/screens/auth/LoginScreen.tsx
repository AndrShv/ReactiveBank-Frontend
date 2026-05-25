import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { AuthButton, AuthInput, FormMessage } from '@/src/components/auth/AuthControls';
import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { loginUser } from '@/src/services/auth-service';
import { pushRoute, replaceRoute } from '@/src/services/navigation';
import { useAuthStore } from '@/src/store/auth-store';
import { palette } from '@/src/theme/tokens';

export function LoginScreen() {
  const setSession = useAuthStore((state) => state.setSession);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit() {
    setError('');

    if (!email.trim() || !password) {
      setError('Введите email и пароль.');
      return;
    }

    try {
      setLoading(true);
      const user = await loginUser({ email: email.trim(), password });
      setSession(user);
      replaceRoute('/');
    } catch (event) {
      setError(event instanceof Error ? event.message : 'Не удалось войти.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Вход"
      subtitle="Авторизуйтесь, чтобы получить JWT и открыть данные пользователя и подписки."
      icon="lock-closed"
      footerText="Нет аккаунта?"
      footerAction="Регистрация"
      footerHref="/register">
      <FormMessage message={error} tone="error" />
      <AuthInput icon="mail" label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="ivan@example.com" />
      <AuthInput icon="key" label="Пароль" value={password} onChangeText={setPassword} secureTextEntry placeholder="password123" />
      <AuthButton title="Войти" icon="log-in" loading={loading} onPress={submit} />
      <Pressable onPress={() => pushRoute('/forgot-password')} hitSlop={10} style={styles.forgotLink}>
        <Text style={styles.link}>Забыли пароль?</Text>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgotLink: {
    alignSelf: 'flex-start',
  },
  link: {
    color: palette.cyan,
    fontSize: 13,
    fontWeight: '900',
  },
});
