import Constants from 'expo-constants';
import { Platform } from 'react-native';

import type { AuthUser, SubscriptionInfo } from '@/src/types/auth';

const API_PORT = '8082';

function getApiBaseUrl() {
  if (process.env.EXPO_PUBLIC_API_BASE_URL) {
    return process.env.EXPO_PUBLIC_API_BASE_URL;
  }

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
      return `http://${window.location.hostname}:${API_PORT}`;
    }

    return `http://localhost:${API_PORT}`;
  }

  const expoHost = Constants.expoConfig?.hostUri?.split(':')[0];

  if (expoHost) {
    return `http://${expoHost}:${API_PORT}`;
  }

  return `http://localhost:${API_PORT}`;
}

type RegisterPayload = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

type ResetRequestPayload = {
  email: string;
};

type ResetConfirmPayload = {
  token: string;
  newPassword: string;
};

type SendCodePayload = {
  to: string;
  code: string;
};

async function request<T>(path: string, options: RequestInit = {}, token?: string | null): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...options,
    headers,
  });

  const text = await response.text();
  const data = text ? parseResponseBody(text) : null;

  if (!response.ok) {
    const message =
      typeof data?.message === 'string'
        ? data.message
        : typeof data?.error === 'string'
          ? data.error
          : text || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

function parseResponseBody(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

export function registerUser(payload: RegisterPayload) {
  return request<AuthUser>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload: LoginPayload) {
  return request<AuthUser>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchCurrentUser(token: string) {
  return request<AuthUser>('/api/auth/me', { method: 'GET' }, token);
}

export function fetchSubscription(token?: string | null, userId?: string) {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : '';
  return request<SubscriptionInfo>(`/api/auth/subscription${query}`, { method: 'GET' }, token);
}

export function requestPasswordReset(payload: ResetRequestPayload) {
  return request<unknown>('/api/password/reset/request', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function confirmPasswordReset(payload: ResetConfirmPayload) {
  return request<unknown>('/api/password/reset/confirm', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function sendEmailCode(payload: SendCodePayload) {
  return request<unknown>('/api/email/send-code', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
