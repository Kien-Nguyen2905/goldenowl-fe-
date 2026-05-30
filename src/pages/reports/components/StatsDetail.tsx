import React from "react";
import { PieChart } from "lucide-react";
import type { SubjectStatistics } from "@/types/score.type";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SUBJECT_KEYS } from "@/constants/subjects";

interface StatsDetailProps {
  data: SubjectStatistics[];
  selectedSubjectCode: string;
  setSelectedSubjectCode: (code: string) => void;
}

export const StatsDetail: React.FC<StatsDetailProps> = ({
  data,
  selectedSubjectCode,
  setSelectedSubjectCode,
}) => {
  return (
    <div className="space-y-6">
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="px-6 py-2">
          <CardTitle className="text-base flex items-center gap-2">
            <PieChart size={18} className="text-indigo-500" />
            Môn phân tích
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 pt-0">
          <div className="grid grid-cols-3 gap-2">
            {data.map((subj) => (
              <div
                key={subj.code}
                onClick={() => setSelectedSubjectCode(subj.code)}
                className={`py-2 text-center cursor-pointer px-1 rounded-xl text-xs font-bold transition-all ${
                  subj.code === selectedSubjectCode
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/10"
                    : "border border-border hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {SUBJECT_KEYS[subj.code as keyof typeof SUBJECT_KEYS] ||
                  subj.code}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StatsDetail;
