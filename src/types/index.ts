// Re-export Prisma types for convenience
export type {
  User,
  UserProfile,
  Account,
  Session,
  Lesson,
  LessonProgress,
  Vocabulary,
  UserVocabulary,
  FlashcardDeck,
  Flashcard,
  StudySession,
  Quiz,
  ChatSession,
  ChatMessage,
} from "@prisma/client";

export {
  Level,
  LessonCategory,
  ProgressStatus,
  PartOfSpeech,
  VocabStatus,
  QuizType,
  ChatScenario,
  MessageRole,
} from "@prisma/client";

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// User with profile
export interface UserWithProfile {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  profile: {
    level: "BEGINNER" | "ELEMENTARY" | "INTERMEDIATE" | "ADVANCED";
    dailyGoal: number;
    totalWordsLearned: number;
    totalStudyMinutes: number;
    currentStreak: number;
    longestStreak: number;
  } | null;
}

// Progress types
export interface DailyProgress {
  todayWordsLearned: number;
  todayGoal: number;
  weeklyProgress: { date: string; words: number }[];
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: "lesson_completed" | "words_learned" | "streak_achieved" | "flashcard_session";
  description: string;
  timestamp: Date;
}

// Flashcard study types
export type FlashcardRating = "AGAIN" | "HARD" | "GOOD" | "EASY";

export interface StudyResult {
  cardId: string;
  rating: FlashcardRating;
}

export interface StudySessionResult {
  cardsStudied: number;
  correctCount: number;
  incorrectCount: number;
  duration: number;
}
