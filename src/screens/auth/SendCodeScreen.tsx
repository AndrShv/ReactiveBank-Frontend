import { useState } from 'react';

import { AuthButton, AuthInput, FormMessage } from '@/src/components/auth/AuthControls';
import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { sendEmailCode } from '@/src/services/auth-service';

export function SendCodeScreen() {
  const [to, setTo] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit() {
    setError('');
    setSuccess('');

    if (!to.trim() || !code.trim()) {
      setError('Введите email получателя и код.');
      return;
    }

    try {
      setLoading(true);
      await sendEmailCode({ to: to.trim(), code: code.trim() });
      setSuccess('Email-код отправлен.');
    } catch (event) {
      setError(event instanceof Error ? event.message : 'Не удалось отправить email-код.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Email-код"
      subtitle="Отдельная форма для endpoint /api/email/send-code: укажите получателя и одноразовый код."
      icon="paper-plane"
      footerText="Готовы войти?"
      footerAction="Логин"
      footerHref="/login">
      <FormMessage message={error} tone="error" />
      <FormMessage message={success} tone="success" />
      <AuthInput icon="mail" label="Получатель" value={to} onChangeText={setTo} keyboardType="email-address" placeholder="ivan@example.com" />
      <AuthInput icon="keypad" label="Код" value={code} onChangeText={setCode} keyboardType="number-pad" placeholder="123456" />
      <AuthButton title="Отправить email-код" icon="send" loading={loading} onPress={submit} />
    </AuthLayout>
  );
}
