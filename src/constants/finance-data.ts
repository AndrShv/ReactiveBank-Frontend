import { palette } from '@/src/theme/tokens';
import type { CryptoAsset, Insight, QuickAction, Transaction } from '@/src/types/finance';

export const quickActions: QuickAction[] = [
  { label: 'Transfer', icon: 'swap-horizontal', color: palette.blue },
  { label: 'Deposit', icon: 'add-circle', color: palette.green },
  { label: 'Withdraw', icon: 'arrow-down-circle', color: palette.purple },
  { label: 'Analytics', icon: 'stats-chart', color: palette.cyan },
];

export const cryptoAssets: CryptoAsset[] = [
  { symbol: 'BTC', name: 'Bitcoin', amount: '0.248 BTC', value: '$16,804', change: '+2.8%', accent: '#F7931A' },
  { symbol: 'ETH', name: 'Ethereum', amount: '3.12 ETH', value: '$10,916', change: '+1.4%', accent: palette.blue },
  { symbol: 'SOL', name: 'Solana', amount: '42.6 SOL', value: '$7,284', change: '+5.1%', accent: palette.purple },
];

export const insights: Insight[] = [
  { title: 'Monthly spend', value: '$4,280', caption: '12% lower than April', trend: 'down' },
  { title: 'Savings rate', value: '31%', caption: '$2,140 moved to Vaults', trend: 'up' },
  { title: 'Subscriptions', value: '$186', caption: '3 bills due this week', trend: 'neutral' },
];

export const recentTransactions: Transaction[] = [
  { id: '1', merchant: 'Apple One', category: 'Subscription', amount: '-$32.99', time: 'Today', icon: 'logo-apple' },
  { id: '2', merchant: 'Coinbase Earn', category: 'Crypto reward', amount: '+$128.40', time: 'Yesterday', icon: 'sparkles' },
  { id: '3', merchant: 'Tesla Supercharger', category: 'Transport', amount: '-$24.16', time: 'Mon', icon: 'flash' },
];

export const chartData = [34, 42, 38, 58, 49, 76, 68, 86, 74, 92, 88, 104];
