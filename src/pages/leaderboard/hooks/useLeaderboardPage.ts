import { useTopGroupA } from "@/hooks/queries/report";
import { PODIUM_RANK_THRESHOLD } from "@/constants/leaderboard";

export const useLeaderboardPage = () => {
  const { data, isLoading, isError } = useTopGroupA();

  const topThree = data
    ? data
        .filter((s) => s.rank <= PODIUM_RANK_THRESHOLD)
        .sort((a, b) => a.rank - b.rank)
    : [];

  const restStudents = data
    ? data
        .filter((s) => s.rank > PODIUM_RANK_THRESHOLD)
        .sort((a, b) => a.rank - b.rank)
    : [];

  return {
    data,
    isLoading,
    isError,
    topThree,
    restStudents,
  };
};
