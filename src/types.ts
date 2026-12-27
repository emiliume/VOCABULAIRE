export type PageId = 'dashboard' | 'grammar' | 'vocabulary' | 'exercises' | 'exam' | 'flashcards' | 'errors' | 'progress' | 'settings';
export type Category = 'grammar' | 'vocabulary';
export type Level = 1 | 2 | 3 | 4 | 5;
export type LessonStatus = 'todo' | 'learning' | 'mastered';

export interface Theme {
  id: string;
  category: Category;
  title: string;
  subtitle: string;
  description: string;
}

export interface LessonSection {
  title: string;
  body: string[];
}

export interface Lesson {
  id: string;
  themeId: string;
  title: string;
  summary: string;
  level: Level;
  objectives: string[];
  sections: LessonSection[];
  comparison?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
  examples: { sentence: string; analysis: string }[];
  pitfalls: string[];
  revision: string[];
}

export type ExerciseType =
  | 'QCM'
  | 'Texte à trous'
  | 'Choix de la forme correcte'
  | 'Transformation'
  | "Correction d'erreurs"
  | 'Association'
  | 'Analyse grammaticale'
  | 'Texte à compléter'
  | 'Formation lexicale'
  | 'Discrimination grammaticale'
  | 'Synonymes et antonymes'
  | 'Expressions idiomatiques'
  | 'Anaphores et pronoms'
  | 'Passif et actif'
  | 'Discours indirect'
  | 'Reformulation à relation logique';

export interface QuestionPair {
  left: string;
  right: string;
}

export interface ClozeBlank {
  id: string;
  choices: string[];
  answer: string;
  explanation: string;
}

export interface Question {
  id: string;
  themeId: string;
  subTheme: string;
  level: Level;
  type: ExerciseType;
  prompt: string;
  instruction?: string;
  choices?: string[];
  pairs?: QuestionPair[];
  answer: string | string[];
  explanation: string;
  whyWrong?: Record<string, string>;
  tags: string[];
  lessonId: string;
  source?: string;
  examFormat?: string;
  passage?: string;
  blanks?: ClozeBlank[];
}

export interface Flashcard {
  id: string;
  themeId: string;
  front: string;
  back: string;
  custom?: boolean;
}

export interface Attempt {
  id: string;
  questionId: string;
  themeId: string;
  correct: boolean;
  timestamp: number;
  source: 'practice' | 'exam';
}

export interface ProgressState {
  lessonStatus: Record<string, LessonStatus>;
  attempts: Attempt[];
  wrongCounts: Record<string, number>;
  lastResult: Record<string, 'correct' | 'incorrect'>;
  knownCards: Record<string, boolean>;
  customCards: Flashcard[];
  customQuestions: Question[];
  recentQuestions: string[];
  dailyGoal: number;
}

export interface ExerciseResult {
  correct: boolean;
  responseLabel: string;
  expectedLabel: string;
  correctCount?: number;
  totalCount?: number;
}
