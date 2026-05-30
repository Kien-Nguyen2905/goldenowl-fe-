export const CACHE_KEY = {
  STUDENT_SCORE: 'student-score',
  SCORE_STATISTICS: 'score-statistics',
  TOP_GROUP_A: 'top-group-a',
} as const;

export type CacheKeyType = typeof CACHE_KEY[keyof typeof CACHE_KEY];
