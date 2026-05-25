import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AuthButton, AuthInput, FormMessage } from '@/src/components/auth/AuthControls';
import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { registerUser } from '@/src/services/auth-service';
import { replaceRoute } from '@/src/services/navigation';

export function RegisterScreen() {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function submit() {
    setError('');
    setSuccess('');

    if (!name.trim() || !surname.trim() || !email.trim() || password.length < 6) {
      setError('Заполните имя, фамилию, email и пароль минимум из 6 символов.');
      return;
    }

    try {
      setLoading(true);
      await registerUser({ name: name.trim(), surname: surname.trim(), email: email.trim(), password });
      setSuccess('Аккаунт создан. Сейчас откроется форма входа.');
      setTimeout(() => replaceRoute('/login'), 650);
    } catch (event) {
      setError(event instanceof Error ? event.message : 'Не удалось зарегистрироваться.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Регистрация"
      subtitle="Создайте профиль ReactiveBank. После регистрации backend возвращает пользователя без JWT, поэтому дальше нужен вход."
      icon="person-add"
      footerText="Уже есть аккаунт?"
      footerAction="Войти"
      footerHref="/login">
      <FormMessage message={error} tone="error" />
      <FormMessage message={success} tone="success" />
      <View style={styles.nameRow}>
        <AuthInput icon="person" label="Имя" value={name} onChangeText={setName} placeholder="Ivan" style={styles.nameInput} />
        <AuthInput icon="people" label="Фамилия" value={surname} onChangeText={setSurname} placeholder="Ivanov" style={styles.nameInput} />
      </View>
      <AuthInput icon="mail" label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="ivan@example.com" />
      <AuthInput icon="key" label="Пароль" value={password} onChangeText={setPassword} secureTextEntry placeholder="password123" />
      <AuthButton title="Создать аккаунт" icon="person-add" loading={loading} onPress={submit} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  nameRow: {
    flexDirection: 'row',
    gap: 10,
  },
  nameInput: {
    minWidth: 0,
  },
});
