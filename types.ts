
export interface Question {
  id: number;
  text: string;
  options: string[];
}

export type AppState = 'CHOICE' | 'QUIZ' | 'ANALYZING' | 'RESULT' | 'LANDING';

export interface QuizResponse {
  question: string;
  answer: string;
}
