import type { GradeLevel } from "@/types/score.type";

export interface GradeConfigItem {
  key: NonNullable<GradeLevel>;
  label: string;
  badgeVariant: "success" | "info" | "warning" | "error";
  color: string;
}

export const GRADE_CONFIG: Record<
  NonNullable<GradeLevel>,
  { label: string; badgeVariant: "success" | "info" | "warning" | "error" }
> = {
  excellent: {
    label: "Xuất Sắc",
    badgeVariant: "success",
  },
  good: {
    label: "Khá",
    badgeVariant: "info",
  },
  average: {
    label: "Trung Bình",
    badgeVariant: "warning",
  },
  poor: {
    label: "Yếu",
    badgeVariant: "error",
  },
};
