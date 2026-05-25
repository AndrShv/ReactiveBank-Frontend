import { useState } from 'react';

import { AuthButton, AuthInput, FormMessage } from '@/src/components/auth/AuthControls';
import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { requestPasswordReset } from '@/src/services/auth-service';
import { pushRoute } from '@/src/services/navigation';

export function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit() {
    setError('');
    setSuccess('');

    if (!email.trim()) {
      setError('Введите email, на который нужно отправить одноразовый пароль.');
      return;
    }

    try {
      setLoading(true);
      await requestPasswordReset({ email: email.trim() });
      setSuccess('Код отправлен. Откроется форма ввода кода и нового пароля.');
      setTimeout(() => pushRoute('/reset-password'), 650);
    } catch (event) {
      setError(event instanceof Error ? event.message : 'Не удалось отправить код.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Сброс пароля"
      subtitle="Введите email. Backend отправит одноразовый код, который нужно указать на следующей форме."
      icon="mail-unread"
      footerText="Вспомнили пароль?"
      footerAction="Войти"
      footerHref="/login">
      <FormMessage message={error} tone="error" />
      <FormMessage message={success} tone="success" />
      <AuthInput icon="mail" label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="ivan@example.com" />
      <AuthButton title="Отправить код" icon="paper-plane" loading={loading} onPress={submit} />
    </AuthLayout>
  );
}
