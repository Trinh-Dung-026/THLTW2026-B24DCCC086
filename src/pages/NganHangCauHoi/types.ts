export interface KnowledgeBlock {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  credits: number;
}

export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface Question {
  id: string;
  code: string;
  subjectId: string;
  knowledgeBlockId: string;
  content: string;
  difficulty: Difficulty;
}

export interface ExamStructureRule {
  knowledgeBlockId: string;
  difficulty: Difficulty;
  count: number;
}

export interface Exam {
  id: string;
  name: string;
  subjectId: string;
  questions: Question[];
  createdAt: string;
}