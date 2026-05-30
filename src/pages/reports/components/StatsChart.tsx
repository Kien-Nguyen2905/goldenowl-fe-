import React from "react";
import type { SubjectStatistics } from "@/types/score.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SUBJECT_KEYS } from "@/constants/subjects";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  XAxis,
  Cell,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

interface StatsChartProps {
  data: SubjectStatistics[];
  selectedSubjectCode: string;
  setSelectedSubjectCode: (code: string) => void;
}

export const StatsChart: React.FC<StatsChartProps> = ({
  data,
  selectedSubjectCode,
}) => {
  const selectedStats =
    data.find((s) => s.code === selectedSubjectCode) || data[0];

  const total = selectedStats
    ? selectedStats.excellent +
      selectedStats.good +
      selectedStats.average +
      selectedStats.poor
    : 0;

  const subjectLabel = SUBJECT_KEYS[selectedSubjectCode as keyof typeof SUBJECT_KEYS];

  const chartData = selectedStats
    ? [
        {
          level: "Xuất Sắc",
          count: selectedStats.excellent,
          fill: "#10b981",
        },
        {
          level: "Khá",
          count: selectedStats.good,
          fill: "#3b82f6",
        },
        {
          level: "Trung Bình",
          count: selectedStats.average,
          fill: "#f59e0b",
        },
        {
          level: "Yếu",
          count: selectedStats.poor,
          fill: "#ef4444",
        },
      ]
    : [];

  const elementConfig = {
    count: { label: "Số lượng " },
    excellent: { label: "Xuất Sắc", color: "#10b981" },
    good: { label: "Khá", color: "#3b82f6" },
    average: { label: "Trung Bình", color: "#f59e0b" },
    poor: { label: "Yếu", color: "#ef4444" },
  } as ChartConfig;

  return (
    <Card className="border-border bg-card shadow-sm overflow-hidden">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-xl sm:text-2xl font-black text-foreground">
          Phổ Điểm Môn {subjectLabel || selectedSubjectCode}
        </CardTitle>
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mt-1">
          <span>Tổng số thí sinh dự thi:</span>
          <span className="text-foreground font-black">{total}</span>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-6">
        <ChartContainer config={elementConfig} className="min-h-[350px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 30,
              right: 12,
              left: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="level"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              className="font-bold fill-muted-foreground text-xs"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              className="font-semibold fill-muted-foreground text-[10px]"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={60}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
              <LabelList
                dataKey="count"
                position="top"
                offset={12}
                className="fill-foreground font-extrabold text-[11px] sm:text-xs"
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
