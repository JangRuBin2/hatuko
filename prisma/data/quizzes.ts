import { QuizType } from "@prisma/client";

export interface QuizSeed {
  question: string;
  questionType: QuizType;
  options?: string[];
  answer: string;
  explanation?: string;
  order: number;
  points: number;
}

// Key is lesson order (1-based)
export const quizzes: Record<number, QuizSeed[]> = {
  // ============================================
  // Lesson 1: Hangul Basics 1 - Basic Vowels
  // ============================================
  1: [
    {
      question: "Which vowel makes the 'a' sound (as in 'father')?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㅏ", "ㅓ", "ㅗ", "ㅜ"],
      answer: "ㅏ",
      explanation: "ㅏ is pronounced like 'a' in 'father'.",
      order: 1,
      points: 10,
    },
    {
      question: "Which vowel makes the 'u' sound (as in 'moon')?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㅗ", "ㅜ", "ㅡ", "ㅣ"],
      answer: "ㅜ",
      explanation: "ㅜ is pronounced like 'oo' in 'moon'.",
      order: 2,
      points: 10,
    },
    {
      question: "Which vowel makes the 'i' sound (as in 'see')?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㅏ", "ㅓ", "ㅡ", "ㅣ"],
      answer: "ㅣ",
      explanation: "ㅣ is pronounced like 'ee' in 'see'.",
      order: 3,
      points: 10,
    },
    {
      question: "ㅗ sounds like 'o' in 'go'.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "Correct! ㅗ is pronounced like 'o' in 'go'.",
      order: 4,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 2: Hangul Basics 2 - Complex Vowels
  // ============================================
  2: [
    {
      question: "Which vowel combination makes the 'ya' sound?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㅑ", "ㅕ", "ㅛ", "ㅠ"],
      answer: "ㅑ",
      explanation: "ㅑ is pronounced 'ya' as in 'yard'.",
      order: 1,
      points: 10,
    },
    {
      question: "What sound does ㅛ make?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ya", "yeo", "yo", "yu"],
      answer: "yo",
      explanation: "ㅛ is pronounced 'yo' as in 'yoga'.",
      order: 2,
      points: 10,
    },
    {
      question: "ㅐ and ㅔ have very similar sounds in modern Korean.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "In modern Korean, ㅐ and ㅔ are often pronounced similarly.",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 3: Hangul Basics 3 - Consonants Part 1
  // ============================================
  3: [
    {
      question: "Which consonant represents the 'n' sound?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㄱ", "ㄴ", "ㄷ", "ㄹ"],
      answer: "ㄴ",
      explanation: "ㄴ is pronounced like 'n' in 'no'.",
      order: 1,
      points: 10,
    },
    {
      question: "What is ㄱ + ㅏ?",
      questionType: "MULTIPLE_CHOICE",
      options: ["나", "가", "다", "마"],
      answer: "가",
      explanation: "ㄱ (g/k) + ㅏ (a) = 가 (ga).",
      order: 2,
      points: 10,
    },
    {
      question: "Which consonant can sound like both 'r' and 'l'?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㄴ", "ㄹ", "ㅁ", "ㅂ"],
      answer: "ㄹ",
      explanation: "ㄹ sounds between 'r' and 'l' depending on position.",
      order: 3,
      points: 10,
    },
    {
      question: "What syllable do ㅁ + ㅏ form?",
      questionType: "FILL_BLANK",
      answer: "마",
      explanation: "ㅁ (m) + ㅏ (a) = 마 (ma).",
      order: 4,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 4: Hangul Basics 4 - Consonants Part 2
  // ============================================
  4: [
    {
      question: "Which consonant is silent at the beginning of a syllable?",
      questionType: "MULTIPLE_CHOICE",
      options: ["ㅇ", "ㅈ", "ㅊ", "ㅎ"],
      answer: "ㅇ",
      explanation: "ㅇ is silent at the beginning but sounds like 'ng' at the end.",
      order: 1,
      points: 10,
    },
    {
      question: "What are 쌍자음 (double consonants)?",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "Consonants written twice",
        "Tensed consonants",
        "Silent consonants",
        "Final consonants",
      ],
      answer: "Tensed consonants",
      explanation: "쌍자음 are tensed versions of consonants (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ).",
      order: 2,
      points: 10,
    },
    {
      question: "받침 refers to the final consonant in a syllable.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "받침 (batchim) is the consonant at the bottom of a syllable block.",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 5: Basic Greetings
  // ============================================
  5: [
    {
      question: "What does '안녕하세요' mean?",
      questionType: "MULTIPLE_CHOICE",
      options: ["Goodbye", "Thank you", "Hello", "Sorry"],
      answer: "Hello",
      explanation: "'안녕하세요' is the formal way to say hello.",
      order: 1,
      points: 10,
    },
    {
      question: "Which phrase means 'Thank you' (formal)?",
      questionType: "MULTIPLE_CHOICE",
      options: ["미안해요", "감사합니다", "괜찮아요", "안녕"],
      answer: "감사합니다",
      explanation: "'감사합니다' is the formal way to say thank you.",
      order: 2,
      points: 10,
    },
    {
      question: "'네' means 'No' in Korean.",
      questionType: "TRUE_FALSE",
      answer: "false",
      explanation: "'네' means 'Yes'. '아니요' means 'No'.",
      order: 3,
      points: 10,
    },
    {
      question: "How do you say 'goodbye' to someone who is leaving?",
      questionType: "MULTIPLE_CHOICE",
      options: ["안녕히 계세요", "안녕히 가세요", "안녕", "감사합니다"],
      answer: "안녕히 가세요",
      explanation: "'안녕히 가세요' is said to someone who is leaving (go in peace).",
      order: 4,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 6: Self Introduction
  // ============================================
  6: [
    {
      question: "How do you say 'I am [name]' formally?",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "나는 [name]이야",
        "저는 [name]입니다",
        "[name]이에요",
        "이름은 [name]",
      ],
      answer: "저는 [name]입니다",
      explanation: "'저는 [name]입니다' is the formal way to introduce yourself.",
      order: 1,
      points: 10,
    },
    {
      question: "What does '만나서 반갑습니다' mean?",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "Where are you from?",
        "Nice to meet you",
        "What is your name?",
        "See you later",
      ],
      answer: "Nice to meet you",
      explanation: "'만나서 반갑습니다' means 'Nice to meet you'.",
      order: 2,
      points: 10,
    },
    {
      question: "'저' is the humble/formal form of 'I'.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "'저' is humble/formal, while '나' is informal.",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 7: Numbers and Counting
  // ============================================
  7: [
    {
      question: "What is '5' in native Korean?",
      questionType: "MULTIPLE_CHOICE",
      options: ["오", "다섯", "넷", "사"],
      answer: "다섯",
      explanation: "'다섯' is 5 in native Korean. '오' is Sino-Korean.",
      order: 1,
      points: 10,
    },
    {
      question: "Which number system is used for money?",
      questionType: "MULTIPLE_CHOICE",
      options: ["Native Korean", "Sino-Korean", "Both", "Neither"],
      answer: "Sino-Korean",
      explanation: "Sino-Korean numbers (일, 이, 삼...) are used for money, dates, and phone numbers.",
      order: 2,
      points: 10,
    },
    {
      question: "'열' means 10 in native Korean.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "'열' is 10 in native Korean. '십' is Sino-Korean.",
      order: 3,
      points: 10,
    },
    {
      question: "How do you say '3 apples' using the correct counter?",
      questionType: "MULTIPLE_CHOICE",
      options: ["사과 삼 개", "사과 세 개", "삼 사과", "세 사과"],
      answer: "사과 세 개",
      explanation: "Use native Korean numbers with counters: 사과 세 개 (three apples).",
      order: 4,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 8: Family Members
  // ============================================
  8: [
    {
      question: "What does '어머니' mean?",
      questionType: "MULTIPLE_CHOICE",
      options: ["Father", "Mother", "Grandmother", "Sister"],
      answer: "Mother",
      explanation: "'어머니' means mother.",
      order: 1,
      points: 10,
    },
    {
      question: "A male would call his older sister:",
      questionType: "MULTIPLE_CHOICE",
      options: ["언니", "누나", "오빠", "형"],
      answer: "누나",
      explanation: "Males call their older sister '누나', females use '언니'.",
      order: 2,
      points: 10,
    },
    {
      question: "'오빠' is used by females to address their older brother.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "Females call older brothers '오빠', males use '형'.",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 9: Food and Drinks
  // ============================================
  9: [
    {
      question: "What is '김치'?",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "Rice",
        "Fermented vegetables (usually cabbage)",
        "Noodles",
        "Soup",
      ],
      answer: "Fermented vegetables (usually cabbage)",
      explanation: "'김치' is fermented vegetables, a staple in Korean cuisine.",
      order: 1,
      points: 10,
    },
    {
      question: "How do you say 'Water, please'?",
      questionType: "MULTIPLE_CHOICE",
      options: ["물 주세요", "밥 주세요", "커피 주세요", "메뉴 주세요"],
      answer: "물 주세요",
      explanation: "'물 주세요' means 'Water, please'.",
      order: 2,
      points: 10,
    },
    {
      question: "'맛있어요' means 'It's delicious'.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "'맛있어요' means 'It's delicious' or 'It tastes good'.",
      order: 3,
      points: 10,
    },
    {
      question: "What is '비빔밥'?",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "Fried chicken",
        "Mixed rice bowl",
        "Grilled meat",
        "Spicy rice cakes",
      ],
      answer: "Mixed rice bowl",
      explanation: "'비빔밥' is a mixed rice bowl with vegetables and sauce.",
      order: 4,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 10: Days and Time
  // ============================================
  10: [
    {
      question: "What day is '월요일'?",
      questionType: "MULTIPLE_CHOICE",
      options: ["Sunday", "Monday", "Friday", "Saturday"],
      answer: "Monday",
      explanation: "'월요일' means Monday (월 = moon/month).",
      order: 1,
      points: 10,
    },
    {
      question: "'오늘' means:",
      questionType: "MULTIPLE_CHOICE",
      options: ["Yesterday", "Today", "Tomorrow", "Now"],
      answer: "Today",
      explanation: "'오늘' means today.",
      order: 2,
      points: 10,
    },
    {
      question: "Hours use native Korean numbers when telling time.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "Hours use native Korean (한 시, 두 시), minutes use Sino-Korean.",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 11: Basic Sentence Structure
  // ============================================
  11: [
    {
      question: "What is the basic Korean sentence order?",
      questionType: "MULTIPLE_CHOICE",
      options: ["SVO", "SOV", "VSO", "OVS"],
      answer: "SOV",
      explanation: "Korean uses Subject-Object-Verb order.",
      order: 1,
      points: 10,
    },
    {
      question: "In '저는 밥을 먹어요', what is the object?",
      questionType: "MULTIPLE_CHOICE",
      options: ["저는", "밥을", "먹어요", "None"],
      answer: "밥을",
      explanation: "'밥을' (rice) is the object, marked by 을.",
      order: 2,
      points: 10,
    },
    {
      question: "The particle 을/를 marks the object of a sentence.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "을 (after consonant) and 를 (after vowel) mark direct objects.",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 12: Topic and Subject Markers
  // ============================================
  12: [
    {
      question: "When do you use 은/는?",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "To mark the object",
        "To mark the topic or contrast",
        "To mark location",
        "To mark time",
      ],
      answer: "To mark the topic or contrast",
      explanation: "은/는 marks the topic of the sentence or creates contrast.",
      order: 1,
      points: 10,
    },
    {
      question: "이/가 is used for:",
      questionType: "MULTIPLE_CHOICE",
      options: [
        "Topics",
        "Objects",
        "New information/subjects",
        "Locations",
      ],
      answer: "New information/subjects",
      explanation: "이/가 marks the grammatical subject, often introducing new information.",
      order: 2,
      points: 10,
    },
    {
      question: "Use 는 after a vowel and 은 after a consonant.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "는 follows vowels (저는), 은 follows consonants (책은).",
      order: 3,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 13: Verb Conjugation Basics
  // ============================================
  13: [
    {
      question: "To get the verb stem, you remove:",
      questionType: "MULTIPLE_CHOICE",
      options: ["-요", "-다", "-어요", "-습니다"],
      answer: "-다",
      explanation: "Remove -다 from the dictionary form to get the stem: 가다 → 가",
      order: 1,
      points: 10,
    },
    {
      question: "What is the present tense of 가다 (to go)?",
      questionType: "MULTIPLE_CHOICE",
      options: ["갔어요", "가요", "갈 거예요", "가다"],
      answer: "가요",
      explanation: "가 + 아요 → 가요 (the ㅏ merges).",
      order: 2,
      points: 10,
    },
    {
      question: "하다 becomes 해요 in present tense.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "하 + 여요 contracts to 해요.",
      order: 3,
      points: 10,
    },
    {
      question: "Add -아요 when the last vowel is ㅏ or ㅗ.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "Use -아요 for bright vowels (ㅏ, ㅗ), -어요 for others.",
      order: 4,
      points: 10,
    },
  ],

  // ============================================
  // Lesson 14: Past and Future Tense
  // ============================================
  14: [
    {
      question: "What is the past tense of 먹다 (to eat)?",
      questionType: "MULTIPLE_CHOICE",
      options: ["먹어요", "먹었어요", "먹을 거예요", "먹다"],
      answer: "먹었어요",
      explanation: "먹 + 었어요 = 먹었어요 (ate).",
      order: 1,
      points: 10,
    },
    {
      question: "How do you say 'I will go' in Korean?",
      questionType: "MULTIPLE_CHOICE",
      options: ["가요", "갔어요", "갈 거예요", "가세요"],
      answer: "갈 거예요",
      explanation: "가 + ㄹ 거예요 = 갈 거예요 (will go).",
      order: 2,
      points: 10,
    },
    {
      question: "Past tense uses -았/었어요 endings.",
      questionType: "TRUE_FALSE",
      answer: "true",
      explanation: "-았어요 for bright vowels, -었어요 for others.",
      order: 3,
      points: 10,
    },
  ],
};
