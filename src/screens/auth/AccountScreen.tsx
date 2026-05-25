import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassCard } from '@/src/components/fintech/GlassCard';
import { fetchCurrentUser, fetchSubscription } from '@/src/services/auth-service';
import { replaceRoute } from '@/src/services/navigation';
import { useAuthStore } from '@/src/store/auth-store';
import { palette, radii, spacing } from '@/src/theme/tokens';
import type { SubscriptionInfo } from '@/src/types/auth';

function FieldRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value || 'Не указано'}</Text>
    </View>
  );
}

function formatBoolean(value?: boolean) {
  if (typeof value !== 'boolean') {
    return undefined;
  }

  return value ? 'Активна' : 'Неактивна';
}

function getSubscriptionMessage(error?: Error | null) {
  if (!error) {
    return null;
  }

  if (error.message.includes('401')) {
    return 'Backend не принял JWT для подписки. Проверьте, что /api/auth/subscription разрешает Bearer token текущего пользователя.';
  }

  return error.message;
}

function getSubscriptionFields(subscription?: SubscriptionInfo) {
  if (!subscription) {
    return [];
  }

  return [
    ['Тариф', subscription.subscriptionPlan ?? subscription.plan],
    ['Статус', formatBoolean(subscription.active) ?? subscription.status],
    ['Начало', subscription.startedAt],
    ['Окончание', subscription.subscriptionExpiresAt ?? subscription.expiresAt ?? 'Без срока окончания'],
  ].filter(([, value]) => typeof value === 'string' && value.length > 0) as string[][];
}

export function AccountScreen() {
  const { logout, token, updateUser, user } = useAuthStore();

  const meQuery = useQuery({
    queryKey: ['auth', 'me', token],
    enabled: Boolean(token),
    queryFn: async () => {
      const currentUser = await fetchCurrentUser(token as string);
      updateUser(currentUser);
      return currentUser;
    },
  });

  const subscriptionQuery = useQuery({
    queryKey: ['auth', 'subscription', token],
    enabled: Boolean(token),
    queryFn: () => fetchSubscription(token),
  });

  function handleLogout() {
    logout();
    replaceRoute('/login');
  }

  if (!token) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <LinearGradient colors={[palette.background, '#111B34', palette.background] as const} style={StyleSheet.absoluteFill} />
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="lock-closed" size={30} color={palette.cyan} />
          </View>
          <Text style={styles.title}>Нужен вход</Text>
          <Text style={styles.caption}>JWT появится после логина. После этого здесь откроются /api/auth/me и подписка.</Text>
          <Pressable onPress={() => replaceRoute('/login')} style={styles.primaryButton}>
            <Ionicons name="log-in" size={18} color={palette.background} />
            <Text style={styles.primaryButtonText}>Открыть логин</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const displayUser = meQuery.data ?? user;
  const subscriptionFields = getSubscriptionFields(subscriptionQuery.data);
  const subscriptionError = getSubscriptionMessage(subscriptionQuery.error);

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={[palette.background, '#111B34', palette.background] as const} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => replaceRoute('/')} style={styles.iconButton}>
            <Ionicons name="chevron-back" size={20} color={palette.text} />
          </Pressable>
          <Pressable onPress={handleLogout} style={styles.logoutButton}>
            <Ionicons name="log-out" size={17} color={palette.cyan} />
            <Text style={styles.logoutText}>Выйти</Text>
          </Pressable>
        </View>

        <View style={styles.profileTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{displayUser?.name?.charAt(0).toUpperCase() ?? 'U'}</Text>
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.title}>{displayUser ? `${displayUser.name} ${displayUser.surname}` : 'Профиль'}</Text>
            <Text style={styles.caption}>{displayUser?.email ?? 'Загрузка пользователя...'}</Text>
          </View>
        </View>

        <GlassCard style={styles.card} intensity={24}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Текущий пользователь</Text>
            <Pressable onPress={() => meQuery.refetch()} style={styles.smallButton}>
              <Ionicons name="refresh" size={15} color={palette.cyan} />
              <Text style={styles.smallButtonText}>Обновить</Text>
            </Pressable>
          </View>
          {meQuery.isError ? (
            <Text style={styles.errorText}>{meQuery.error.message}</Text>
          ) : (
            <View style={styles.fieldList}>
              <FieldRow label="Имя" value={displayUser?.name} />
              <FieldRow label="Фамилия" value={displayUser?.surname} />
              <FieldRow label="Email" value={displayUser?.email} />
              <FieldRow label="Роль" value={displayUser?.role} />
              <FieldRow label="Подписка" value={displayUser?.subscriptionPlan} />
              <FieldRow label="Аккаунт" value={formatBoolean(displayUser?.active)} />
            </View>
          )}
        </GlassCard>

        <GlassCard style={styles.card} intensity={24}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Моя подписка</Text>
            <Pressable onPress={() => subscriptionQuery.refetch()} style={styles.smallButton}>
              <Ionicons name="card" size={15} color={palette.cyan} />
              <Text style={styles.smallButtonText}>GET</Text>
            </Pressable>
          </View>
          {subscriptionQuery.isError ? (
            <Text style={styles.errorText}>{subscriptionError}</Text>
          ) : subscriptionFields.length > 0 ? (
            <View style={styles.fieldList}>
              {subscriptionFields.map(([label, value]) => (
                <FieldRow key={label} label={label} value={value} />
              ))}
            </View>
          ) : (
            <View style={styles.emptySubscription}>
              <Ionicons name="card-outline" size={22} color={palette.textMuted} />
              <Text style={styles.emptySubscriptionText}>Подписка пока не найдена.</Text>
            </View>
          )}
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 116,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  iconButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.glassStrong,
  },
  logoutButton: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(34, 211, 238, 0.08)',
    paddingHorizontal: 13,
  },
  logoutText: {
    color: palette.cyan,
    fontSize: 13,
    fontWeight: '900',
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(34, 211, 238, 0.11)',
  },
  avatarText: {
    color: palette.text,
    fontSize: 23,
    fontWeight: '900',
  },
  profileCopy: {
    flex: 1,
  },
  title: {
    color: palette.text,
    fontSize: 29,
    fontWeight: '900',
  },
  caption: {
    marginTop: 7,
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
  },
  card: {
    marginTop: 12,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTitle: {
    color: palette.text,
    fontSize: 17,
    fontWeight: '900',
  },
  smallButton: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(34, 211, 238, 0.09)',
    paddingHorizontal: 11,
  },
  smallButtonText: {
    color: palette.cyan,
    fontSize: 12,
    fontWeight: '900',
  },
  fieldList: {
    marginTop: 14,
    gap: 10,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    borderRadius: radii.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  fieldLabel: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '800',
  },
  fieldValue: {
    flex: 1,
    color: palette.text,
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'right',
  },
  errorText: {
    marginTop: 14,
    color: '#FCA5A5',
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '700',
  },
  emptySubscription: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: radii.sm,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    padding: 12,
  },
  emptySubscriptionText: {
    color: palette.textSoft,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: 'rgba(34, 211, 238, 0.1)',
    marginBottom: 18,
  },
  primaryButton: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: radii.md,
    backgroundColor: palette.cyan,
    paddingHorizontal: 18,
    marginTop: spacing.lg,
  },
  primaryButtonText: {
    color: palette.background,
    fontSize: 15,
    fontWeight: '900',
  },
});
