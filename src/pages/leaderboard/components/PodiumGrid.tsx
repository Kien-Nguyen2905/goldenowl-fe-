import React from "react";
import { Sparkles } from "lucide-react";
import type { TopGroupAStudent } from "@/types/score.type";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PODIUM_CONFIG } from "@/constants/leaderboard";

interface PodiumCardProps {
  student: TopGroupAStudent;
}

const PodiumCard: React.FC<PodiumCardProps> = ({ student }) => {
  const cfg = PODIUM_CONFIG[student.rank] || PODIUM_CONFIG[3];

  return (
    <Card
      className={`relative border ${cfg.bg} ${cfg.border} p-6 sm:p-8 flex flex-col justify-between items-center text-center shadow-lg ${
        cfg.glow
      } transition-all duration-500 hover:scale-[1.02] ${
        student.rank === 1 ? "md:-translate-y-4 md:scale-[1.04] z-10" : ""
      }`}
    >
      <CardContent className="flex flex-col items-center w-full p-0">
        {student.rank === 1 && (
          <>
            <Sparkles
              className="absolute top-4 left-4 text-amber-400/40 animate-pulse"
              size={20}
            />
            <Sparkles
              className="absolute top-6 right-6 text-amber-400/40 animate-pulse delay-100"
              size={16}
            />
          </>
        )}

        <div
          className={`w-14 h-14 rounded-2xl bg-card border ${cfg.border} flex items-center justify-center shadow-sm relative ring-4 ${cfg.ring}`}
        >
          <span className={`text-2xl font-black ${cfg.text}`}>
            {student.rank}
          </span>
        </div>

        <div className="mt-5 space-y-1">
          <Badge variant={cfg.badgeVariant}>{cfg.label}</Badge>
          <h4 className="text-xl font-black text-foreground mt-1.5">
            SBD: {student.sbd}
          </h4>
        </div>

        <div className="my-6 w-full space-y-2 bg-card/60 rounded-2xl p-4 border border-border/60">
          <div className="flex justify-between text-xs font-semibold text-muted-foreground border-b border-border/40 pb-1.5">
            <span>Toán học</span>
            <span className="text-foreground font-extrabold">
              {student.mathScore}
            </span>
          </div>
          <div className="flex justify-between text-xs font-semibold text-muted-foreground border-b border-border/40 pb-1.5">
            <span>Vật lý</span>
            <span className="text-foreground font-extrabold">
              {student.physicsScore}
            </span>
          </div>
          <div className="flex justify-between text-xs font-semibold text-muted-foreground pb-0.5">
            <span>Hóa học</span>
            <span className="text-foreground font-extrabold">
              {student.chemistryScore}
            </span>
          </div>
        </div>

        <div className="space-y-0.5">
          <span className="text-[10px] text-muted-foreground uppercase font-bold ">
            TỔNG ĐIỂM
          </span>
          <p className={`text-3xl font-black ${cfg.text} leading-none`}>
            {student.totalScore.toFixed(2)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

interface PodiumGridProps {
  topThree: TopGroupAStudent[];
}

export const PodiumGrid: React.FC<PodiumGridProps> = ({ topThree }) => {
  const rank1 = topThree.find((s) => s.rank === 1);
  const rank2 = topThree.find((s) => s.rank === 2);
  const rank3 = topThree.find((s) => s.rank === 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pt-4">
      <div className="order-2 md:order-1">
        {rank2 && <PodiumCard student={rank2} />}
      </div>
      <div className="order-1 md:order-2">
        {rank1 && <PodiumCard student={rank1} />}
      </div>
      <div className="order-3 md:order-3">
        {rank3 && <PodiumCard student={rank3} />}
      </div>
    </div>
  );
};
