import { useQuery } from '@tanstack/react-query';

import { fetchCryptoPrices } from '@/src/services/market-service';

export function useFinanceDashboard() {
  return useQuery({
    queryKey: ['crypto-prices'],
    queryFn: fetchCryptoPrices,
    staleTime: 15_000,
  });
}
