import { useState } from "react";
import { useScoreStatistics } from "@/hooks/queries/report";

export const useReportStatsPage = () => {
  const { data, isLoading, isError } = useScoreStatistics();
  const [selectedSubjectCode, setSelectedSubjectCode] =
    useState<string>("toan");

  const getSubjectStats = (code: string) => {
    return data?.find((s) => s.code === code) || null;
  };

  const selectedStats = getSubjectStats(selectedSubjectCode);
  const totalStudentsForSelected = selectedStats
    ? selectedStats.excellent +
      selectedStats.good +
      selectedStats.average +
      selectedStats.poor
    : 0;

  return {
    data,
    isLoading,
    isError,
    selectedSubjectCode,
    setSelectedSubjectCode,
    selectedStats,
    totalStudentsForSelected,
  };
};
