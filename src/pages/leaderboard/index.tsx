import React from "react";
import { useLeaderboardPage } from "./hooks/useLeaderboardPage";
import { Trophy } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PodiumGrid } from "./components/PodiumGrid";
import { LeaderboardTable } from "./components/LeaderboardTable";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";

export const Leaderboard: React.FC = () => {
  const { isLoading, isError, topThree, restStudents } = useLeaderboardPage();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        title="Bảng Vàng Thủ Khoa Khối A Toàn Quốc"
        description="10 thí sinh có tổng điểm tổ hợp 3 môn Toán Học, Vật Lý và Hóa Học cao nhất cả nước"
        icon={<Trophy size={24} />}
      />

      {isLoading && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Skeleton className="h-96 rounded-3xl" />
            <Skeleton className="h-96 rounded-3xl" />
            <Skeleton className="h-96 rounded-3xl" />
          </div>
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      )}

      {isError && <ErrorState message="Lỗi server. Vui lòng tải lại trang." />}

      {!isLoading &&
        !isError &&
        (topThree.length > 0 || restStudents.length > 0) && (
          <div className="space-y-12">
            {topThree.length > 0 && <PodiumGrid topThree={topThree} />}
            {restStudents.length > 0 && (
              <LeaderboardTable restStudents={restStudents} />
            )}
          </div>
        )}

      {!isLoading &&
        !isError &&
        topThree.length === 0 &&
        restStudents.length === 0 && (
          <EmptyState
            title="Không có dữ liệu thủ khoa"
            description="Hiện tại hệ thống chưa cập nhật danh sách thủ khoa khối A toàn quốc."
          />
        )}
    </div>
  );
};

export default Leaderboard;
