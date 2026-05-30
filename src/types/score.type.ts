export type GradeLevel = 'excellent' | 'good' | 'average' | 'poor' | null;

export interface SubjectScore {
  score: number | null;
  gradeLevel: GradeLevel;
}

export interface StudentScores {
  toan: SubjectScore;
  ngu_van: SubjectScore;
  ngoai_ngu: SubjectScore;
  vat_ly: SubjectScore;
  hoa_hoc: SubjectScore;
  sinh_hoc: SubjectScore;
  lich_su: SubjectScore;
  dia_ly: SubjectScore;
  gdcd: SubjectScore;
  [key: string]: SubjectScore;
}

export interface StudentScoreDetail {
  sbd: string;
  maNgoaiNgu: string | null;
  scores: StudentScores;
}

export interface SubjectStatistics {
  code: string;
  excellent: number;
  good: number;
  average: number;
  poor: number;
}

export interface TopGroupAStudent {
  rank: number;
  sbd: string;
  mathScore: number;
  physicsScore: number;
  chemistryScore: number;
  totalScore: number;
}
