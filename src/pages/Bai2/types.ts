export interface Subject {
  id: string;
  name: string;
}

export interface StudyLog {
  id: string;
  subjectId: string;
  date: string; 
  duration: number; 
  content: string;
  notes?: string;
}

export interface MonthlyGoal {
  id: string;
  subjectId: string; 
  month: string; 
  targetDuration: number; 
}