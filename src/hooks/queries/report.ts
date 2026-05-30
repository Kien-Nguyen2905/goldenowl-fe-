import { useQuery } from '@tanstack/react-query';
import { CACHE_KEY } from './index';
import { getScoreStatisticsApi, getTopGroupAApi } from '@/services/reportApi';

export const useScoreStatistics = () => {
  return useQuery({
    queryKey: [CACHE_KEY.SCORE_STATISTICS],
    queryFn: getScoreStatisticsApi,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export const useTopGroupA = () => {
  return useQuery({
    queryKey: [CACHE_KEY.TOP_GROUP_A],
    queryFn: getTopGroupAApi,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};
