import { create } from 'zustand';

import type { AuthUser } from '@/src/types/auth';

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  setSession: (user: AuthUser) => void;
  updateUser: (user: AuthUser) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  setSession: (user) => set({ user, token: user.token }),
  updateUser: (user) => set((state) => ({ user, token: user.token ?? state.token })),
  logout: () => set({ user: null, token: null }),
}));
