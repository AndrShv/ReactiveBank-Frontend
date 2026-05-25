export type AuthRole = 'USER' | 'ADMIN';

export type AuthUser = {
  id: string;
  name: string;
  surname: string;
  email: string;
  role: AuthRole;
  token: string | null;
  subscriptionPlan?: string;
  active?: boolean;
  createdAt?: string;
};

export type SubscriptionInfo = {
  id?: string;
  userId?: string;
  plan?: string;
  status?: string;
  startedAt?: string;
  expiresAt?: string;
  subscriptionPlan?: string;
  subscriptionExpiresAt?: string | null;
  active?: boolean;
  [key: string]: unknown;
};
