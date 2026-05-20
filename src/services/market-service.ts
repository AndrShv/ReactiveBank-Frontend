import { cryptoAssets } from '@/src/constants/finance-data';

export async function fetchCryptoPrices() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return cryptoAssets.map((asset, index) => ({
    ...asset,
    pulse: index === 0 ? 'Live' : 'Synced',
  }));
}
