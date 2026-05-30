import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY } from "./index";
import { getScoreApi } from "@/services/scoreApi";

export const useStudentScore = (sbd: string, enabled = false) => {
  return useQuery({
    queryKey: [CACHE_KEY.STUDENT_SCORE, sbd],
    queryFn: () => getScoreApi(sbd),
    enabled: enabled && !!sbd,
  });
};
