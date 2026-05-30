import React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface PageHeaderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  extra?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  icon,
  extra,
}) => {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 shrink-0 flex items-center justify-center">
            {icon}
          </div>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground leading-none">
              {title}
            </h2>
            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        {extra && <div className="shrink-0">{extra}</div>}
      </CardContent>
    </Card>
  );
};
