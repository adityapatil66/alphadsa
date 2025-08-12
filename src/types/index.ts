export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  isGuest: boolean;
  progress: Record<string, boolean>;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  problemLinks: ProblemLink[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isCompleted?: boolean;
}

export interface ProblemLink {
  id: string;
  title: string;
  url: string;
  platform: string;
}

export interface SubChapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  subChapters: SubChapter[];
  isComingSoon?: boolean;
}

export interface CodeSubmission {
  language: 'java' | 'python' | 'cpp';
  code: string;
  input?: string;
}

export interface CodeResult {
  output: string;
  error?: string;
  executionTime?: number;
}
