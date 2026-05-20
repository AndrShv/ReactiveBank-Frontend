import { create } from 'zustand';

type FinanceState = {
  hiddenBalance: boolean;
  toggleHiddenBalance: () => void;
};

export const useFinanceStore = create<FinanceState>((set) => ({
  hiddenBalance: false,
  toggleHiddenBalance: () => set((state) => ({ hiddenBalance: !state.hiddenBalance })),
}));
