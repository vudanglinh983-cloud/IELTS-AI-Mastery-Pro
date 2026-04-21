
export enum PageType {
  HOME = 'home',
  PRACTICE = 'practice',
  ANALYTICS = 'analytics',
  ROADMAP = 'roadmap',
  PROFILE = 'profile',
  SPEAKING_TUTOR = 'speaking_tutor',
  WRITING_FEEDBACK = 'writing_feedback',
  LISTENING_TEST = 'listening_test',
  READING_TEST = 'reading_test'
}

export interface SkillProgress {
  skill: string;
  band: number;
  change?: string;
  progress: number;
  color: string;
  icon: string;
}

export interface FeedbackSuggestion {
  original: string;
  suggested: string;
  reason: string;
}
