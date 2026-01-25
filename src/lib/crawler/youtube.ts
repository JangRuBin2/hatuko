/**
 * YouTube Trending Fetcher
 *
 * Fetches trending videos from YouTube Korea directly via API
 */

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

// YouTube Data API types
interface YouTubeVideo {
  id: string;
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      high?: { url: string };
      medium?: { url: string };
      default?: { url: string };
    };
    channelTitle: string;
    categoryId: string;
    publishedAt: string;
  };
  statistics?: {
    viewCount: string;
    likeCount: string;
  };
}

interface YouTubeResponse {
  items: YouTubeVideo[];
  nextPageToken?: string;
}

// YouTube category ID to TrendCategory mapping
const CATEGORY_MAP: Record<string, string> = {
  "10": "KPOP",      // Music
  "1": "DRAMA",      // Film & Animation
  "24": "VARIETY",   // Entertainment
  "25": "NEWS",      // News & Politics
  "22": "CULTURE",   // People & Blogs
  "17": "SPORTS",    // Sports
  "26": "CULTURE",   // Howto & Style
  "23": "VARIETY",   // Comedy
  "20": "OTHER",     // Gaming
};

// Keywords for categorizing content
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  KPOP: ["kpop", "k-pop", "아이돌", "뮤직비디오", "mv", "bts", "blackpink", "뉴진스", "에스파", "스트레이키즈", "세븐틴", "아이브"],
  DRAMA: ["드라마", "drama", "웹드라마", "넷플릭스", "디즈니+", "예고편", "티빙"],
  VARIETY: ["예능", "런닝맨", "놀면뭐하니", "나혼자산다", "유퀴즈", "신서유기", "출연"],
  NEWS: ["뉴스", "news", "속보", "정치", "경제", "시사"],
  MEME: ["밈", "meme", "웃긴", "레전드", "짤", "shorts"],
  SLANG: ["신조어", "유행어", "줄임말"],
  FOOD: ["먹방", "mukbang", "요리", "레시피", "맛집", "음식"],
  CULTURE: ["한국", "korea", "문화", "전통", "kculture"],
  SPORTS: ["스포츠", "축구", "야구", "농구", "올림픽", "경기"],
};

/**
 * Detect category from video title and description
 */
function detectCategory(title: string, description: string, youtubeCategoryId: string): string {
  const text = `${title} ${description}`.toLowerCase();

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(keyword => text.includes(keyword.toLowerCase()))) {
      return category;
    }
  }

  return CATEGORY_MAP[youtubeCategoryId] || "OTHER";
}

/**
 * Extract Korean keywords from text
 */
function extractKeywords(title: string, description: string): string[] {
  const koreanRegex = /[가-힣]+/g;
  const text = `${title} ${description}`;
  const matches = text.match(koreanRegex) || [];

  const commonWords = new Set(["의", "를", "이", "가", "은", "는", "에", "에서", "로", "으로", "와", "과", "도", "만", "까지", "하는", "있는", "되는"]);
  const keywords = matches
    .filter(word => word.length >= 2 && !commonWords.has(word))
    .slice(0, 10);

  return [...new Set(keywords)];
}

/**
 * Estimate difficulty level based on content
 */
function estimateDifficulty(title: string, description: string): string {
  const text = `${title} ${description}`;

  if (text.includes("뉴스") || text.includes("시사") || text.includes("정치") || text.includes("경제")) {
    return "ADVANCED";
  }
  if (text.includes("드라마") || text.includes("예능") || text.includes("인터뷰")) {
    return "INTERMEDIATE";
  }
  if (text.includes("kpop") || text.includes("음악") || text.includes("먹방") || text.includes("mv")) {
    return "ELEMENTARY";
  }

  return "INTERMEDIATE";
}

/**
 * Transform YouTube video to TrendingVideo
 */
function transformVideo(video: YouTubeVideo): TrendingVideo {
  const category = detectCategory(
    video.snippet.title,
    video.snippet.description,
    video.snippet.categoryId
  );

  return {
    id: video.id,
    title: video.snippet.title,
    description: video.snippet.description.slice(0, 300),
    thumbnailUrl: video.snippet.thumbnails.high?.url ||
                  video.snippet.thumbnails.medium?.url ||
                  video.snippet.thumbnails.default?.url || "",
    videoUrl: `https://www.youtube.com/watch?v=${video.id}`,
    channelTitle: video.snippet.channelTitle,
    category,
    keywords: extractKeywords(video.snippet.title, video.snippet.description),
    viewCount: video.statistics ? parseInt(video.statistics.viewCount) : 0,
    likeCount: video.statistics?.likeCount ? parseInt(video.statistics.likeCount) : null,
    difficulty: estimateDifficulty(video.snippet.title, video.snippet.description),
    publishedAt: video.snippet.publishedAt,
  };
}

/**
 * Fetch trending videos from YouTube Korea
 */
export async function fetchYouTubeTrending(maxResults: number = 25): Promise<TrendingVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    console.warn("YOUTUBE_API_KEY not configured, using mock data");
    return getMockTrendingVideos();
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?` +
      `part=snippet,statistics&` +
      `chart=mostPopular&` +
      `regionCode=KR&` +
      `maxResults=${maxResults}&` +
      `key=${apiKey}`
    );

    if (!response.ok) {
      throw new Error(`YouTube API error: ${response.status}`);
    }

    const data: YouTubeResponse = await response.json();
    return data.items.map(transformVideo);
  } catch (error) {
    console.error("Failed to fetch YouTube trending:", error);
    return getMockTrendingVideos();
  }
}

/**
 * Mock trending videos for development/testing
 */
function getMockTrendingVideos(): TrendingVideo[] {
  return [
    {
      id: "dQw4w9WgXcQ",
      title: "[MV] NewJeans(뉴진스) - Super Shy",
      description: "뉴진스의 새 뮤직비디오입니다. K-POP의 새로운 트렌드를 만들어가는 그룹!",
      thumbnailUrl: "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      channelTitle: "HYBE LABELS",
      category: "KPOP",
      keywords: ["뉴진스", "뮤직비디오", "트렌드"],
      viewCount: 50000000,
      likeCount: 2000000,
      difficulty: "ELEMENTARY",
      publishedAt: "2024-01-15T00:00:00Z",
    },
    {
      id: "kJQP7kiw5Fk",
      title: "요즘 핫한 한국 먹방 | 떡볶이, 김밥, 라면",
      description: "한국의 길거리 음식을 소개합니다. 떡볶이는 매운 떡 요리예요. 김밥은 한국식 롤이에요.",
      thumbnailUrl: "https://i.ytimg.com/vi/kJQP7kiw5Fk/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
      channelTitle: "Korean Food Channel",
      category: "FOOD",
      keywords: ["먹방", "떡볶이", "김밥", "라면", "한국", "음식"],
      viewCount: 1000000,
      likeCount: 50000,
      difficulty: "ELEMENTARY",
      publishedAt: "2024-01-14T00:00:00Z",
    },
    {
      id: "9bZkp7q19f0",
      title: "런닝맨 레전드 모음 | 웃긴 장면 하이라이트",
      description: "한국 예능 런닝맨의 재미있는 장면들입니다. 한국어 표현을 배워보세요!",
      thumbnailUrl: "https://i.ytimg.com/vi/9bZkp7q19f0/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/watch?v=9bZkp7q19f0",
      channelTitle: "SBS Entertainment",
      category: "VARIETY",
      keywords: ["런닝맨", "예능", "레전드", "웃긴"],
      viewCount: 5000000,
      likeCount: 150000,
      difficulty: "INTERMEDIATE",
      publishedAt: "2024-01-13T00:00:00Z",
    },
    {
      id: "fJ9rUzIMcZQ",
      title: "2024 한국 신조어 & 유행어 총정리",
      description: "요즘 한국에서 쓰는 신조어들! 어쩔티비, 갓생살기, 스불재 등 재미있는 표현들을 알아봐요.",
      thumbnailUrl: "https://i.ytimg.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ",
      channelTitle: "Korean Slang",
      category: "SLANG",
      keywords: ["신조어", "유행어", "어쩔티비", "갓생살기"],
      viewCount: 800000,
      likeCount: 40000,
      difficulty: "ADVANCED",
      publishedAt: "2024-01-12T00:00:00Z",
    },
    {
      id: "OPf0YbXqDm0",
      title: "[드라마] 눈물의 여왕 명장면 모음",
      description: "넷플릭스 인기 드라마 눈물의 여왕의 감동적인 장면들입니다.",
      thumbnailUrl: "https://i.ytimg.com/vi/OPf0YbXqDm0/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
      channelTitle: "tvN Drama",
      category: "DRAMA",
      keywords: ["드라마", "눈물의여왕", "넷플릭스", "명장면"],
      viewCount: 3000000,
      likeCount: 100000,
      difficulty: "INTERMEDIATE",
      publishedAt: "2024-01-11T00:00:00Z",
    },
    {
      id: "hT_nvWreIhg",
      title: "BTS 정국 'Seven' 무대 모음",
      description: "방탄소년단 정국의 솔로곡 Seven 무대 모음입니다.",
      thumbnailUrl: "https://i.ytimg.com/vi/hT_nvWreIhg/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/watch?v=hT_nvWreIhg",
      channelTitle: "HYBE LABELS",
      category: "KPOP",
      keywords: ["BTS", "정국", "방탄소년단", "무대"],
      viewCount: 80000000,
      likeCount: 5000000,
      difficulty: "ELEMENTARY",
      publishedAt: "2024-01-10T00:00:00Z",
    },
  ];
}
