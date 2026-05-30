import React from "react";
import { useReportStatsPage } from "./hooks/useReportStatsPage";
import { BarChart3 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatsChart } from "./components/StatsChart";
import { StatsDetail } from "./components/StatsDetail";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";

export const ReportStats: React.FC = () => {
  const {
    isLoading,
    isError,
    selectedSubjectCode,
    setSelectedSubjectCode,
    data,
  } = useReportStatsPage();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Thống Kê Phổ Điểm Quốc Gia THPT 2024"
        description="Phân tích biểu đồ phân bổ chất lượng học lực dựa trên kết quả thi cử của học sinh trên cả nước."
        icon={<BarChart3 size={24} />}
      />

      {isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Skeleton className="lg:col-span-2 h-[450px] rounded-3xl" />
          <Skeleton className="h-[450px] rounded-3xl" />
        </div>
      )}

      {isError && <ErrorState message="Lỗi server. Vui lòng tải lại trang." />}

      {data && data.length > 0 && !isLoading && !isError && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <StatsChart
              data={data}
              selectedSubjectCode={selectedSubjectCode}
              setSelectedSubjectCode={setSelectedSubjectCode}
            />
          </div>
          <StatsDetail
            data={data}
            selectedSubjectCode={selectedSubjectCode}
            setSelectedSubjectCode={setSelectedSubjectCode}
          />
        </div>
      )}

      {!isLoading && !isError && (!data || data.length === 0) && (
        <EmptyState
          title="Không có dữ liệu thống kê"
          description="Hiện tại hệ thống chưa cập nhật dữ liệu thống kê phổ điểm quốc gia."
        />
      )}
    </div>
  );
};

export default ReportStats;
