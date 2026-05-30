import React from "react";
import { AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ErrorStateProps {
  message?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = "Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại sau.",
}) => {
  return (
    <Card className="border border-destructive/20 bg-destructive/5 max-w-md mx-auto p-6 text-center animate-in zoom-in-95 duration-300 shadow-sm">
      <CardContent className="flex flex-col items-center gap-3 p-0">
        <AlertCircle className="h-8 w-8 text-destructive" />
        <p className="text-sm font-semibold text-destructive">{message}</p>
      </CardContent>
    </Card>
  );
};
