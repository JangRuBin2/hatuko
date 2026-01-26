import useSWR, { SWRConfiguration } from "swr";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    const error = new Error("An error occurred while fetching the data.");
    throw error;
  }
  return res.json();
};

// User Progress Hook
export interface UserProgress {
  todayWordsLearned: number;
  todayGoal: number;
  weeklyProgress: { date: string; words: number }[];
  recentActivity: {
    type: "lesson_completed" | "flashcard_study";
    title: string;
    timestamp: string | null;
  }[];
  currentLesson: {
    id: string;
    title: string;
    titleKo: string;
    progress: number;
  } | null;
}

export function useUserProgress(config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<UserProgress>(
    "/api/users/progress",
    fetcher,
    config
  );

  return {
    progress: data,
    isLoading,
    isError: error,
    mutate,
  };
}

// User Profile Hook
export interface AvatarConfigType {
  skinColor: string;
  hairStyle: string;
  hairColor: string;
  eyeStyle: string;
  mouthStyle: string;
  accessory: string;
  bgColor: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  level: string;
  dailyGoal: number;
  timezone: string;
  currentStreak: number;
  longestStreak: number;
  totalStudyMinutes: number;
  totalWordsLearned: number;
  lastStudyDate: string | null;
  avatarConfig: AvatarConfigType | null;
}

export function useUserProfile(config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<{ profile: UserProfile }>(
    "/api/users",
    fetcher,
    config
  );

  return {
    profile: data?.profile,
    isLoading,
    isError: error,
    mutate,
  };
}

// Vocabulary Hook
export interface VocabularyItem {
  id: string;
  vocabularyId: string;
  word: string;
  reading: string | null;
  meaning: string;
  meaningKo: string | null;
  partOfSpeech: string | null;
  exampleSentence: string | null;
  exampleTranslation: string | null;
  level: string;
  status: "NEW" | "LEARNING" | "REVIEWING" | "MASTERED";
  mastery: number;
  isFavorite: boolean;
  note: string | null;
  nextReviewAt: string | null;
  createdAt: string;
}

export interface VocabularyResponse {
  items: VocabularyItem[];
  total: number;
  page: number;
  totalPages: number;
}

export function useVocabulary(
  params?: { page?: number; limit?: number; status?: string; search?: string },
  config?: SWRConfiguration
) {
  const queryString = new URLSearchParams();
  if (params?.page) queryString.set("page", params.page.toString());
  if (params?.limit) queryString.set("limit", params.limit.toString());
  if (params?.status) queryString.set("status", params.status);
  if (params?.search) queryString.set("search", params.search);

  const url = `/api/vocabulary${queryString.toString() ? `?${queryString}` : ""}`;

  const { data, error, isLoading, mutate } = useSWR<VocabularyResponse>(
    url,
    fetcher,
    config
  );

  return {
    vocabulary: data?.items ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? 1,
    totalPages: data?.totalPages ?? 1,
    isLoading,
    isError: error,
    mutate,
  };
}

// Lessons Hook
export interface Lesson {
  id: string;
  title: string;
  titleKo: string | null;
  description: string | null;
  level: string;
  category: string;
  order: number;
  estimatedMinutes: number;
  xpReward: number;
  progress?: {
    status: string;
    score: number | null;
  };
}

export interface LessonsResponse {
  lessons: {
    [level: string]: Lesson[];
  };
  userProgress: {
    lessonId: string;
    status: string;
  }[];
}

export function useLessons(config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<LessonsResponse>(
    "/api/lessons",
    fetcher,
    config
  );

  return {
    lessons: data?.lessons ?? {},
    userProgress: data?.userProgress ?? [],
    isLoading,
    isError: error,
    mutate,
  };
}

// Single Lesson Hook
export interface LessonDetail extends Lesson {
  content: Record<string, unknown> | null;
  vocabularies: {
    id: string;
    word: string;
    reading: string | null;
    meaning: string;
    meaningKo: string | null;
  }[];
  quizzes: {
    id: string;
    questionType: string;
    question: string;
    options: string[] | null;
    answer: string;
    points: number;
    order: number;
  }[];
}

export function useLesson(id: string | undefined, config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<{ lesson: LessonDetail }>(
    id ? `/api/lessons/${id}` : null,
    fetcher,
    config
  );

  return {
    lesson: data?.lesson,
    isLoading,
    isError: error,
    mutate,
  };
}

// Flashcard Decks Hook
export interface FlashcardDeck {
  id: string;
  name: string;
  description: string | null;
  cardCount: number;
  progress: number;
  lastStudied: string | null;
}

export interface FlashcardDecksResponse {
  decks: FlashcardDeck[];
  total: number;
}

export function useFlashcardDecks(config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<FlashcardDecksResponse>(
    "/api/flashcards/decks",
    fetcher,
    config
  );

  return {
    decks: data?.decks ?? [],
    total: data?.total ?? 0,
    isLoading,
    isError: error,
    mutate,
  };
}

// Study Session Hook
export interface StudyCard {
  id: string;
  front: string;
  back: string;
  hint: string | null;
  currentInterval: number;
  currentEaseFactor: number;
  repetitions: number;
}

export interface StudySessionResponse {
  deckName: string;
  cards: StudyCard[];
  total: number;
}

export function useStudySession(deckId: string | undefined, config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<StudySessionResponse>(
    deckId ? `/api/flashcards/study/${deckId}` : null,
    fetcher,
    config
  );

  return {
    session: data,
    isLoading,
    isError: error,
    mutate,
  };
}

// API mutation helpers
export async function createVocabulary(data: {
  word: string;
  reading?: string;
  meaning: string;
  meaningKo?: string;
  partOfSpeech?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  level?: string;
}) {
  const res = await fetch("/api/vocabulary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create vocabulary");
  return res.json();
}

export async function deleteVocabulary(id: string) {
  const res = await fetch(`/api/vocabulary/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete vocabulary");
  return res.json();
}

export async function updateVocabulary(id: string, data: Partial<VocabularyItem>) {
  const res = await fetch(`/api/vocabulary/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update vocabulary");
  return res.json();
}

export async function createFlashcardDeck(data: { name: string; description?: string }) {
  const res = await fetch("/api/flashcards/decks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create deck");
  return res.json();
}

export async function deleteFlashcardDeck(id: string) {
  const res = await fetch(`/api/flashcards/decks/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete deck");
  return res.json();
}

export async function updateFlashcardDeck(id: string, data: { name?: string; description?: string; isPublic?: boolean }) {
  const res = await fetch(`/api/flashcards/decks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update deck");
  return res.json();
}

// Deck Detail Hook
export interface DeckCard {
  id: string;
  front: string;
  back: string;
  hint: string | null;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: string | null;
}

export interface DeckDetail {
  id: string;
  name: string;
  description: string | null;
  isPublic: boolean;
  cards: DeckCard[];
  createdAt: string;
}

export function useDeckDetail(deckId: string | undefined, config?: SWRConfiguration) {
  const { data, error, isLoading, mutate } = useSWR<{ deck: DeckDetail }>(
    deckId ? `/api/flashcards/decks/${deckId}` : null,
    fetcher,
    config
  );

  return {
    deck: data?.deck,
    isLoading,
    isError: error,
    mutate,
  };
}

// Card CRUD
export async function createFlashcard(data: {
  deckId: string;
  front: string;
  back: string;
  hint?: string;
}) {
  const res = await fetch("/api/flashcards/cards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create card");
  return res.json();
}

export async function updateFlashcard(id: string, data: { front?: string; back?: string; hint?: string }) {
  const res = await fetch(`/api/flashcards/cards/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update card");
  return res.json();
}

export async function deleteFlashcard(id: string) {
  const res = await fetch(`/api/flashcards/cards/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete card");
  return res.json();
}

export async function submitStudyResult(
  deckId: string,
  results: { cardId: string; rating: "AGAIN" | "HARD" | "GOOD" | "EASY" }[]
) {
  const res = await fetch(`/api/flashcards/study/${deckId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ results }),
  });
  if (!res.ok) throw new Error("Failed to submit study result");
  return res.json();
}

export async function updateUserProfile(data: {
  level?: string;
  dailyGoal?: number;
  timezone?: string;
  avatarConfig?: AvatarConfigType;
}) {
  const res = await fetch("/api/users", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update profile");
  return res.json();
}

export async function completeLesson(lessonId: string, score: number) {
  const res = await fetch("/api/lessons/complete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lessonId, score }),
  });
  if (!res.ok) throw new Error("Failed to complete lesson");
  return res.json();
}

// Support Ticket Hook
export interface SupportTicket {
  id: string;
  subject: string;
  message: string;
  category: "ACCOUNT" | "BILLING" | "BUG_REPORT" | "FEATURE_REQUEST" | "CONTENT" | "OTHER";
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  response: string | null;
  respondedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SupportTicketsResponse {
  tickets: SupportTicket[];
  total: number;
  page: number;
  totalPages: number;
}

export function useSupportTickets(
  params?: { page?: number; status?: string },
  config?: SWRConfiguration
) {
  const queryString = new URLSearchParams();
  if (params?.page) queryString.set("page", params.page.toString());
  if (params?.status) queryString.set("status", params.status);

  const url = `/api/support${queryString.toString() ? `?${queryString}` : ""}`;

  const { data, error, isLoading, mutate } = useSWR<SupportTicketsResponse>(
    url,
    fetcher,
    config
  );

  return {
    tickets: data?.tickets ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? 1,
    totalPages: data?.totalPages ?? 1,
    isLoading,
    isError: error,
    mutate,
  };
}

export async function createSupportTicket(data: {
  subject: string;
  message: string;
  category: string;
}) {
  const res = await fetch("/api/support", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create support ticket");
  return res.json();
}

export async function closeSupportTicket(id: string) {
  const res = await fetch(`/api/support/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "CLOSED" }),
  });
  if (!res.ok) throw new Error("Failed to close ticket");
  return res.json();
}

export async function deleteSupportTicket(id: string) {
  const res = await fetch(`/api/support/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete ticket");
  return res.json();
}

// Trending Hook
export interface TrendingVideo {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  channelTitle: string;
  category: string;
  keywords: string[];
  viewCount: number;
  likeCount: number | null;
  difficulty: string;
  publishedAt: string;
}

export interface TrendingResponse {
  videos: TrendingVideo[];
  total: number;
}

export function useTrending(
  params?: { category?: string },
  config?: SWRConfiguration
) {
  const queryString = new URLSearchParams();
  if (params?.category) queryString.set("category", params.category);

  const url = `/api/trending${queryString.toString() ? `?${queryString}` : ""}`;

  const { data, error, isLoading, mutate } = useSWR<TrendingResponse>(
    url,
    fetcher,
    config
  );

  return {
    videos: data?.videos ?? [],
    total: data?.total ?? 0,
    isLoading,
    isError: error,
    mutate,
  };
}
