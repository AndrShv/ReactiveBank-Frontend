import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type QuickAction = {
  label: string;
  icon: IconName;
  color: string;
};

export type CryptoAsset = {
  symbol: string;
  name: string;
  amount: string;
  value: string;
  change: string;
  accent: string;
};

export type Insight = {
  title: string;
  value: string;
  caption: string;
  trend: 'up' | 'down' | 'neutral';
};

export type Transaction = {
  id: string;
  merchant: string;
  category: string;
  amount: string;
  time: string;
  icon: IconName;
};
