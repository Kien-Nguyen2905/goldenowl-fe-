import React from "react";
import type { TopGroupAStudent } from "@/types/score.type";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

interface LeaderboardTableProps {
  restStudents: TopGroupAStudent[];
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  restStudents,
}) => {
  return (
    <div className="space-y-4">
      <Card className="border-border bg-card shadow-sm overflow-hidden pt-0">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/40 border-b border-border/80">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-extrabold text-foreground py-4 px-6 text-center w-20 uppercase text-xs">
                    Hạng
                  </TableHead>
                  <TableHead className="font-extrabold text-foreground py-4 px-6 uppercase text-xs">
                    Số báo danh
                  </TableHead>
                  <TableHead className="font-extrabold text-foreground py-4 px-6 text-center uppercase text-xs">
                    Môn Toán
                  </TableHead>
                  <TableHead className="font-extrabold text-foreground py-4 px-6 text-center uppercase text-xs">
                    Môn Vật lý
                  </TableHead>
                  <TableHead className="font-extrabold text-foreground py-4 px-6 text-center uppercase text-xs">
                    Môn Hóa học
                  </TableHead>
                  <TableHead className="font-extrabold text-foreground py-4 px-6 text-right uppercase text-xs">
                    Tổng điểm
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {restStudents.map((stud) => (
                  <TableRow key={stud.sbd}>
                    <TableCell className="py-4 px-6 text-center">
                      <div className="inline-flex w-7 h-7 rounded-lg bg-muted text-muted-foreground border border-border font-bold text-xs items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                        {stud.rank}
                      </div>
                    </TableCell>
                    <TableCell className="py-4 px-6">
                      <span className="font-bold text-foreground">
                        {stud.sbd}
                      </span>
                    </TableCell>
                    <TableCell className="py-4 px-6 text-center font-semibold text-foreground">
                      {stud.mathScore}
                    </TableCell>
                    <TableCell className="py-4 px-6 text-center font-semibold text-foreground">
                      {stud.physicsScore}
                    </TableCell>
                    <TableCell className="py-4 px-6 text-center font-semibold text-foreground">
                      {stud.chemistryScore}
                    </TableCell>
                    <TableCell className="py-4 px-6 text-right">
                      <span className="font-black text-primary text-base">
                        {stud.totalScore.toFixed(2)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
