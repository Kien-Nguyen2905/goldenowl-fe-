import React from "react";
import { Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "Không có dữ liệu",
  description = "Hiện tại không tìm thấy thông tin hiển thị ở đây.",
  icon = <Inbox className="h-10 w-10 text-muted-foreground/60" />,
}) => {
  return (
    <Card className="border border-dashed border-border bg-card/40 p-8 sm:p-12 text-center max-w-md mx-auto animate-in zoom-in-95 duration-300 shadow-sm">
      <CardContent className="flex flex-col items-center gap-4 p-0">
        <div className="p-4 rounded-3xl bg-muted/60 flex items-center justify-center">
          {icon}
        </div>
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
