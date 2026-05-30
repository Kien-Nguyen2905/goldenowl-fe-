import { ApiUtils } from '.';
import { PATH } from './path';
import type { SubjectStatistics, TopGroupAStudent } from '@/types/score.type';

export const getScoreStatisticsApi = async (): Promise<SubjectStatistics[]> => {
  return await ApiUtils.request<SubjectStatistics[]>(PATH.statistics);
};

export const getTopGroupAApi = async (): Promise<TopGroupAStudent[]> => {
  return await ApiUtils.request<TopGroupAStudent[]>(PATH.top_group_a);
};
