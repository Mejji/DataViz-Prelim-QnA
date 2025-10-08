
export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string | string[];
  explanation?: string;
}

export interface Section {
  section: string;
  questions: Question[];
}

export interface QuizData {
  quiz: Section[];
}