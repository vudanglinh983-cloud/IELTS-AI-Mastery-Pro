
export enum PageType {
  HOME = 'home',
  PRACTICE = 'practice',
  ANALYTICS = 'analytics',
  ROADMAP = 'roadmap',
  PROFILE = 'profile',
  SPEAKING_TUTOR = 'speaking_tutor',
  WRITING_FEEDBACK = 'writing_feedback',
  LISTENING_TEST = 'listening_test',
  READING_TEST = 'reading_test',
  VOCABULARY = 'vocabulary'
}

export interface SkillProgress {
  skill: string;
  band: number;
  change?: string;
  progress: number;
  color: string;
  icon: string;
}

export interface ReadingQuestion {
  id: string;
  type: 'true_false' | 'multiple_choice' | 'matching_heading';
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface ReadingLesson {
  id: string;
  type: 'reading';
  title: string;
  passage: string;
  questions: ReadingQuestion[];
  level: 'B1' | 'B2' | 'C1';
  topic: string;
  estimated_time: number;
  sourceUrl?: string;
}

export interface FeedbackSuggestion {
  original: string;
  suggested: string;
  reason: string;
}
