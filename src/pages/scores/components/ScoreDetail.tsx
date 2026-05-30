import React from "react";
import type { StudentScoreDetail } from "@/types/score.type";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GRADE_CONFIG } from "@/constants/grades";
import { SUBJECT_KEYS } from "@/constants/subjects";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

interface ScoreDetailProps {
  data: StudentScoreDetail;
}

export const ScoreDetail: React.FC<ScoreDetailProps> = ({ data }) => {
  return (
    <Card className="p-0 sm:p-6 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-0 sm:pb-6">
        <div className="flex items-center gap-3">
          <h3 className="text-xl sm:text-2xl font-black text-foreground">
            SBD: <span className="text-primary">{data.sbd}</span>
          </h3>
        </div>
        {data.maNgoaiNgu && (
          <div className="flex flex-row sm:flex-col gap-2 sm:gap-1 items-center sm:items-end justify-between sm:justify-start bg-muted/50 sm:bg-transparent p-2.5 sm:p-0 rounded-xl border border-border sm:border-0 w-full sm:w-auto">
            <span className="text-xs text-muted-foreground font-bold uppercase">
              Mã ngoại ngữ
            </span>
            <span className="px-3 py-1 rounded-lg bg-primary/10 font-bold text-primary text-xs sm:text-sm">
              {data.maNgoaiNgu}
            </span>
          </div>
        )}
      </div>
      <CardContent className="p-0">
        <div className="border border-border rounded-xl overflow-x-auto bg-card/50">
          <Table className="min-w-[320px] sm:min-w-full">
            <TableHeader className="bg-muted/40 font-bold">
              <TableRow>
                <TableHead className="font-extrabold text-foreground py-3 px-3 sm:py-4 sm:px-4 w-[40%] text-xs sm:text-sm uppercase">
                  Môn thi
                </TableHead>
                <TableHead className="font-extrabold text-foreground text-center py-3 px-3 sm:py-4 sm:px-4 w-[30%] text-xs sm:text-sm uppercase">
                  Điểm thi
                </TableHead>
                <TableHead className="font-extrabold text-foreground text-right py-3 px-3 sm:py-4 sm:px-4 w-[30%] text-xs sm:text-sm uppercase">
                  Phân loại
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Object.keys(SUBJECT_KEYS).map((subKey) => {
                const subScore = data.scores[subKey];
                const label = SUBJECT_KEYS[subKey as keyof typeof SUBJECT_KEYS];
                const hasScore = subScore && subScore.score !== null;
                const tier =
                  hasScore && subScore.gradeLevel
                    ? GRADE_CONFIG[subScore.gradeLevel]
                    : null;

                return (
                  <TableRow
                    key={subKey}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <TableCell className="font-medium text-foreground py-3 px-3 sm:py-4 sm:px-4 text-xs sm:text-sm">
                      {label}
                    </TableCell>
                    <TableCell className="text-center py-3 px-3 sm:py-4 sm:px-4 font-bold text-sm sm:text-base text-foreground tabular-nums">
                      {hasScore ? (
                        subScore.score?.toFixed(2)
                      ) : (
                        <span className="text-muted-foreground text-xs sm:text-sm font-medium italic">
                          Không dự thi
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right py-3 px-3 sm:py-4 sm:px-4">
                      {hasScore && subScore.gradeLevel && tier ? (
                        <Badge
                          variant={tier.badgeVariant}
                          className="font-medium text-[10px] sm:text-xs"
                        >
                          {tier.label}
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground font-bold">
                          —
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
