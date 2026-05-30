import React from "react";
import { Search, AlertCircle, BookOpen, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ScoreDetail } from "./components/ScoreDetail";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useSearchScorePage } from "@/pages/scores/hooks/useSearchScorePage";
import { ErrorState } from "@/components/ErrorState";

export const SearchScore: React.FC = () => {
  const {
    sbdInput,
    validationError,
    isLoading,
    isError,
    error,
    handleValidate,
    handleSearchSubmit,
    data,
  } = useSearchScorePage();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Tra Cứu Kết Quả Kỳ Thi THPT 2024"
        description="Nhập Số Báo Danh của học sinh để tra cứu kết quả điểm thi chính xác nhất từ dữ liệu quốc gia."
        icon={<BookOpen size={24} />}
      />

      <Card>
        <CardContent className="p-6 max-w-2xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="space-y-3">
            <div className="relative flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Nhập số báo danh"
                  value={sbdInput}
                  onChange={(e) => handleValidate(e.target.value)}
                  className={`w-full h-12 pl-12 pr-4 border bg-background/50 text-foreground font-medium text-base`}
                />
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
              </div>
              <Button
                type="submit"
                disabled={!!validationError || isLoading}
                className="h-12 px-8"
              >
                {isLoading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  "Tra cứu"
                )}
              </Button>
            </div>
            {validationError && (
              <div className="flex items-center gap-2 text-destructive text-sm font-semibold pl-2">
                <AlertCircle size={15} />
                <span>{validationError}</span>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="space-y-6">
          <Skeleton className="h-28 rounded-2xl" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-44 rounded-2xl" />
            <Skeleton className="h-44 rounded-2xl" />
            <Skeleton className="h-44 rounded-2xl" />
          </div>
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      )}

      {isError && (
        <ErrorState
          message={
            (error as any)?.message || `Lỗi server. Vui lòng kiểm tra lại.`
          }
        />
      )}

      {data && !isLoading && !isError && <ScoreDetail data={data} />}
    </div>
  );
};

export default SearchScore;
