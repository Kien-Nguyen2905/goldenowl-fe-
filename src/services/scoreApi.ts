import { ApiUtils } from ".";
import { PATH } from "./path";
import type { StudentScoreDetail } from "@/types/score.type";

export const getScoreApi = async (sbd: string): Promise<StudentScoreDetail> => {
  return await ApiUtils.request<StudentScoreDetail>(`${PATH.score}/${sbd}`);
};
