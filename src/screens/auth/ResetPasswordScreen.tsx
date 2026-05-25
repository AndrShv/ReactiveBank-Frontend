import { useState } from 'react';

import { AuthButton, AuthInput, FormMessage } from '@/src/components/auth/AuthControls';
import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { confirmPasswordReset } from '@/src/services/auth-service';
import { replaceRoute } from '@/src/services/navigation';

export function ResetPasswordScreen() {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit() {
    setError('');
    setSuccess('');

    if (!token.trim() || newPassword.length < 6) {
      setError('Введите одноразовый код и новый пароль минимум из 6 символов.');
      return;
    }

    try {
      setLoading(true);
      await confirmPasswordReset({ token: token.trim(), newPassword });
      setSuccess('Пароль обновлён. Сейчас откроется форма входа.');
      setTimeout(() => replaceRoute('/login'), 650);
    } catch (event) {
      const message = event instanceof Error ? event.message : '';
      setError(
        message.includes('403')
          ? 'Backend отклонил сброс пароля. Проверьте код или разрешите endpoint /api/password/reset/confirm в Spring Security.'
          : message || 'Не удалось обновить пароль.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Новый пароль"
      subtitle="Введите одноразовый код из email и задайте новый пароль. После подтверждения вернём вас на вход."
      icon="shield-checkmark"
      footerText="Нужен новый код?"
      footerAction="Отправить ещё раз"
      footerHref="/forgot-password">
      <FormMessage message={error} tone="error" />
      <FormMessage message={success} tone="success" />
      <AuthInput icon="keypad" label="Одноразовый код" value={token} onChangeText={setToken} keyboardType="number-pad" placeholder="123456" />
      <AuthInput icon="lock-closed" label="Новый пароль" value={newPassword} onChangeText={setNewPassword} secureTextEntry placeholder="newPassword123" />
      <AuthButton title="Обновить пароль" icon="checkmark" loading={loading} onPress={submit} />
    </AuthLayout>
  );
}
