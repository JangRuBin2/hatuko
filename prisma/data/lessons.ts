import { Level, LessonCategory } from "@prisma/client";

export interface LessonSeed {
  title: string;
  titleKo: string;
  description: string;
  level: Level;
  category: LessonCategory;
  order: number;
  estimatedMinutes: number;
  xpReward: number;
  isPublished: boolean;
  content: {
    sections: {
      title: string;
      content: string;
    }[];
  };
}

export const lessons: LessonSeed[] = [
  // ============================================
  // BEGINNER - HANGUL (한글)
  // ============================================
  {
    title: "Hangul Basics 1: Basic Vowels",
    titleKo: "한글 기초 1: 기본 모음",
    description: "Learn the 6 basic Korean vowels",
    level: "BEGINNER",
    category: "HANGUL",
    order: 1,
    estimatedMinutes: 15,
    xpReward: 10,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Introduction to Hangul",
          content:
            "The Korean alphabet, known as Hangul (한글), was created in 1443 by King Sejong the Great. It is considered one of the most scientific and logical writing systems in the world. Unlike Chinese characters or Japanese kanji, Hangul was specifically designed to be easy to learn.",
        },
        {
          title: "The 6 Basic Vowels",
          content:
            "Korean has 10 basic vowels, but we'll start with the 6 simplest ones:\n\n• ㅏ (a) - like 'a' in 'father'\n• ㅓ (eo) - like 'u' in 'sun'\n• ㅗ (o) - like 'o' in 'go'\n• ㅜ (u) - like 'oo' in 'moon'\n• ㅡ (eu) - no English equivalent, like saying 'u' with spread lips\n• ㅣ (i) - like 'ee' in 'see'",
        },
        {
          title: "Writing Practice",
          content:
            "Each vowel is written with simple strokes:\n\n• ㅏ - one vertical line with a short horizontal line to the right\n• ㅓ - one vertical line with a short horizontal line to the left\n• ㅗ - one horizontal line with a short vertical line above\n• ㅜ - one horizontal line with a short vertical line below\n• ㅡ - one horizontal line\n• ㅣ - one vertical line",
        },
      ],
    },
  },
  {
    title: "Hangul Basics 2: Complex Vowels",
    titleKo: "한글 기초 2: 복합 모음",
    description: "Learn the remaining vowels including compound vowels",
    level: "BEGINNER",
    category: "HANGUL",
    order: 2,
    estimatedMinutes: 20,
    xpReward: 15,
    isPublished: true,
    content: {
      sections: [
        {
          title: "The Remaining Basic Vowels",
          content:
            "Now let's learn the remaining 4 basic vowels:\n\n• ㅑ (ya) - like 'ya' in 'yard'\n• ㅕ (yeo) - like 'yu' in 'yum'\n• ㅛ (yo) - like 'yo' in 'yoga'\n• ㅠ (yu) - like 'you'",
        },
        {
          title: "Compound Vowels",
          content:
            "Korean also has compound vowels made by combining basic vowels:\n\n• ㅐ (ae) - like 'a' in 'cat'\n• ㅔ (e) - like 'e' in 'bed'\n• ㅒ (yae) - like 'ya' in 'yam'\n• ㅖ (ye) - like 'ye' in 'yes'\n• ㅘ (wa) - like 'wa' in 'water'\n• ㅙ (wae) - like 'we' in 'wet'\n• ㅚ (oe) - like 'we' in 'wet'\n• ㅝ (wo) - like 'wo' in 'won'\n• ㅞ (we) - like 'we' in 'wet'\n• ㅟ (wi) - like 'we' in 'week'\n• ㅢ (ui) - 'eu' + 'i' combined",
        },
        {
          title: "Practice Tip",
          content:
            "Don't worry about memorizing all compound vowels at once. Focus on the basic 10 vowels first, and you'll naturally learn the compounds as you encounter them in words.",
        },
      ],
    },
  },
  {
    title: "Hangul Basics 3: Consonants Part 1",
    titleKo: "한글 기초 3: 자음 1부",
    description: "Learn the first set of Korean consonants",
    level: "BEGINNER",
    category: "HANGUL",
    order: 3,
    estimatedMinutes: 20,
    xpReward: 15,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Introduction to Consonants",
          content:
            "Korean has 14 basic consonants and 5 double consonants. Let's start with the first 7 basic consonants:\n\n• ㄱ (g/k) - like 'g' in 'go' or 'k' in 'kite'\n• ㄴ (n) - like 'n' in 'no'\n• ㄷ (d/t) - like 'd' in 'do' or 't' in 'top'\n• ㄹ (r/l) - between 'r' and 'l'\n• ㅁ (m) - like 'm' in 'mom'\n• ㅂ (b/p) - like 'b' in 'boy' or 'p' in 'pop'\n• ㅅ (s) - like 's' in 'sun'",
        },
        {
          title: "Consonant Shapes",
          content:
            "King Sejong designed consonants to represent the shape of your mouth when making the sound:\n\n• ㄱ - represents the tongue touching the back of the mouth\n• ㄴ - represents the tongue touching the front of the mouth\n• ㅁ - represents the shape of the mouth (square)\n• ㅅ - represents the shape of teeth\n• ㅇ - represents the shape of the throat (used as a silent placeholder)",
        },
        {
          title: "Building Syllables",
          content:
            "Korean syllables are built by combining consonants and vowels. The basic structure is: Consonant + Vowel\n\nExamples:\n• ㄱ + ㅏ = 가 (ga)\n• ㄴ + ㅏ = 나 (na)\n• ㄷ + ㅏ = 다 (da)\n• ㅁ + ㅏ = 마 (ma)",
        },
      ],
    },
  },
  {
    title: "Hangul Basics 4: Consonants Part 2",
    titleKo: "한글 기초 4: 자음 2부",
    description: "Learn the remaining consonants and double consonants",
    level: "BEGINNER",
    category: "HANGUL",
    order: 4,
    estimatedMinutes: 25,
    xpReward: 20,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Remaining Basic Consonants",
          content:
            "Let's learn the remaining 7 basic consonants:\n\n• ㅇ (ng/silent) - silent at the beginning, 'ng' at the end\n• ㅈ (j) - like 'j' in 'job'\n• ㅊ (ch) - like 'ch' in 'church'\n• ㅋ (k) - like 'k' in 'kite' (aspirated)\n• ㅌ (t) - like 't' in 'top' (aspirated)\n• ㅍ (p) - like 'p' in 'pop' (aspirated)\n• ㅎ (h) - like 'h' in 'hello'",
        },
        {
          title: "Double Consonants (쌍자음)",
          content:
            "Korean has 5 double consonants that are pronounced with more tension:\n\n• ㄲ (kk) - tense 'k'\n• ㄸ (tt) - tense 't'\n• ㅃ (pp) - tense 'p'\n• ㅆ (ss) - tense 's'\n• ㅉ (jj) - tense 'j'\n\nThese are pronounced with a stronger, more abrupt sound.",
        },
        {
          title: "Final Consonants (받침)",
          content:
            "Korean syllables can end with a consonant called 받침 (batchim):\n\n• 간 (gan) = ㄱ + ㅏ + ㄴ\n• 달 (dal) = ㄷ + ㅏ + ㄹ\n• 밤 (bam) = ㅂ + ㅏ + ㅁ\n\nThe final consonant changes the pronunciation of the syllable.",
        },
      ],
    },
  },

  // ============================================
  // BEGINNER - CONVERSATION (회화)
  // ============================================
  {
    title: "Basic Greetings",
    titleKo: "기본 인사",
    description: "Essential Korean greetings for daily life",
    level: "BEGINNER",
    category: "CONVERSATION",
    order: 5,
    estimatedMinutes: 15,
    xpReward: 10,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Hello & Goodbye",
          content:
            "The most important greetings in Korean:\n\n• 안녕하세요 (annyeonghaseyo) - Hello (formal)\n• 안녕 (annyeong) - Hi/Bye (informal, to friends)\n• 안녕히 가세요 (annyeonghi gaseyo) - Goodbye (to someone leaving)\n• 안녕히 계세요 (annyeonghi gyeseyo) - Goodbye (to someone staying)",
        },
        {
          title: "Thank You & Sorry",
          content:
            "Expressing gratitude and apology:\n\n• 감사합니다 (gamsahamnida) - Thank you (formal)\n• 고마워요 (gomawoyo) - Thanks (polite)\n• 고마워 (gomawo) - Thanks (informal)\n• 죄송합니다 (joesonghamnida) - I'm sorry (formal)\n• 미안해요 (mianhaeyo) - Sorry (polite)\n• 미안해 (mianhae) - Sorry (informal)",
        },
        {
          title: "Yes & No",
          content:
            "Simple responses:\n\n• 네 (ne) / 예 (ye) - Yes\n• 아니요 (aniyo) - No (polite)\n• 아니 (ani) - No (informal)\n• 괜찮아요 (gwaenchanayo) - It's okay / I'm fine",
        },
      ],
    },
  },
  {
    title: "Self Introduction",
    titleKo: "자기 소개",
    description: "Learn how to introduce yourself in Korean",
    level: "BEGINNER",
    category: "CONVERSATION",
    order: 6,
    estimatedMinutes: 20,
    xpReward: 15,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Basic Introduction",
          content:
            "How to introduce yourself:\n\n• 저는 [name]입니다 (jeoneun [name]-imnida) - I am [name] (formal)\n• 제 이름은 [name]이에요 (je ireumeun [name]-ieyo) - My name is [name]\n• 처음 뵙겠습니다 (cheoeum boepgesseumnida) - Nice to meet you (formal)\n• 만나서 반갑습니다 (mannaseo bangapseumnida) - Nice to meet you",
        },
        {
          title: "Talking About Nationality",
          content:
            "Saying where you're from:\n\n• 저는 [country]에서 왔어요 (jeoneun [country]-eseo wasseoyo) - I came from [country]\n• 저는 [country] 사람이에요 (jeoneun [country] saram-ieyo) - I am [nationality]\n\nCommon countries:\n• 미국 (miguk) - USA\n• 영국 (yeongguk) - UK\n• 일본 (ilbon) - Japan\n• 중국 (jungguk) - China\n• 한국 (hanguk) - Korea",
        },
        {
          title: "Sample Introduction",
          content:
            "A complete self-introduction:\n\n안녕하세요.\n저는 Tom입니다.\n미국에서 왔어요.\n만나서 반갑습니다.\n\n(Hello. I am Tom. I came from the USA. Nice to meet you.)",
        },
      ],
    },
  },
  {
    title: "Numbers and Counting",
    titleKo: "숫자와 세기",
    description: "Learn Korean number systems",
    level: "BEGINNER",
    category: "CONVERSATION",
    order: 7,
    estimatedMinutes: 25,
    xpReward: 20,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Sino-Korean Numbers",
          content:
            "Used for dates, money, phone numbers, addresses:\n\n• 일 (il) - 1\n• 이 (i) - 2\n• 삼 (sam) - 3\n• 사 (sa) - 4\n• 오 (o) - 5\n• 육 (yuk) - 6\n• 칠 (chil) - 7\n• 팔 (pal) - 8\n• 구 (gu) - 9\n• 십 (sip) - 10\n• 백 (baek) - 100\n• 천 (cheon) - 1,000",
        },
        {
          title: "Native Korean Numbers",
          content:
            "Used for counting things, age, hours:\n\n• 하나 (hana) - 1\n• 둘 (dul) - 2\n• 셋 (set) - 3\n• 넷 (net) - 4\n• 다섯 (daseot) - 5\n• 여섯 (yeoseot) - 6\n• 일곱 (ilgop) - 7\n• 여덟 (yeodeol) - 8\n• 아홉 (ahop) - 9\n• 열 (yeol) - 10",
        },
        {
          title: "When to Use Which",
          content:
            "Sino-Korean:\n• Dates: 2024년 1월 15일\n• Money: 5,000원 (오천 원)\n• Phone: 010-1234-5678\n\nNative Korean:\n• Age: 스물다섯 살 (25 years old)\n• Counting: 사과 세 개 (3 apples)\n• Hours: 두 시 (2 o'clock)",
        },
      ],
    },
  },

  // ============================================
  // BEGINNER - VOCABULARY (어휘)
  // ============================================
  {
    title: "Family Members",
    titleKo: "가족",
    description: "Learn Korean words for family members",
    level: "BEGINNER",
    category: "VOCABULARY",
    order: 8,
    estimatedMinutes: 15,
    xpReward: 10,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Immediate Family",
          content:
            "Basic family terms:\n\n• 가족 (gajok) - family\n• 아버지 (abeoji) - father\n• 어머니 (eomeoni) - mother\n• 부모님 (bumonim) - parents\n• 형 (hyeong) - older brother (male speaking)\n• 오빠 (oppa) - older brother (female speaking)\n• 누나 (nuna) - older sister (male speaking)\n• 언니 (eonni) - older sister (female speaking)\n• 남동생 (namdongsaeng) - younger brother\n• 여동생 (yeodongsaeng) - younger sister",
        },
        {
          title: "Extended Family",
          content:
            "Grandparents and more:\n\n• 할아버지 (harabeoji) - grandfather\n• 할머니 (halmeoni) - grandmother\n• 삼촌 (samchon) - uncle\n• 이모 (imo) - aunt (mother's sister)\n• 고모 (gomo) - aunt (father's sister)\n• 사촌 (sachon) - cousin",
        },
        {
          title: "Cultural Note",
          content:
            "In Korean culture, the terms for siblings change based on the speaker's gender. Also, Koreans often use family terms for non-family members to show closeness or respect. For example, calling a slightly older woman '언니' (eonni) even if she's not your sister.",
        },
      ],
    },
  },
  {
    title: "Food and Drinks",
    titleKo: "음식과 음료",
    description: "Essential vocabulary for dining",
    level: "BEGINNER",
    category: "VOCABULARY",
    order: 9,
    estimatedMinutes: 20,
    xpReward: 15,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Korean Foods",
          content:
            "Popular Korean dishes:\n\n• 밥 (bap) - rice/meal\n• 김치 (gimchi) - kimchi\n• 불고기 (bulgogi) - grilled marinated beef\n• 비빔밥 (bibimbap) - mixed rice bowl\n• 김밥 (gimbap) - Korean rice roll\n• 라면 (ramyeon) - instant noodles\n• 삼겹살 (samgyeopsal) - pork belly\n• 치킨 (chikin) - fried chicken\n• 떡볶이 (tteokbokki) - spicy rice cakes",
        },
        {
          title: "Drinks",
          content:
            "Common beverages:\n\n• 물 (mul) - water\n• 커피 (keopi) - coffee\n• 차 (cha) - tea\n• 우유 (uyu) - milk\n• 주스 (juseu) - juice\n• 맥주 (maekju) - beer\n• 소주 (soju) - Korean liquor\n• 콜라 (kolla) - cola",
        },
        {
          title: "Useful Phrases",
          content:
            "At a restaurant:\n\n• 메뉴판 주세요 (menyupan juseyo) - Menu, please\n• 이거 주세요 (igeo juseyo) - This one, please\n• 맛있어요 (masisseoyo) - It's delicious\n• 배불러요 (baebulleoyo) - I'm full\n• 계산이요 (gyesaniyo) - Check, please",
        },
      ],
    },
  },
  {
    title: "Days and Time",
    titleKo: "요일과 시간",
    description: "Learn to tell time and days of the week",
    level: "BEGINNER",
    category: "VOCABULARY",
    order: 10,
    estimatedMinutes: 15,
    xpReward: 10,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Days of the Week",
          content:
            "The seven days:\n\n• 월요일 (woryoil) - Monday\n• 화요일 (hwayoil) - Tuesday\n• 수요일 (suyoil) - Wednesday\n• 목요일 (mogyoil) - Thursday\n• 금요일 (geumyoil) - Friday\n• 토요일 (toyoil) - Saturday\n• 일요일 (iryoil) - Sunday\n\n• 오늘 (oneul) - today\n• 어제 (eoje) - yesterday\n• 내일 (naeil) - tomorrow",
        },
        {
          title: "Telling Time",
          content:
            "Hours use native Korean numbers, minutes use Sino-Korean:\n\n• 지금 몇 시예요? (jigeum myeot siyeyo?) - What time is it now?\n• 한 시 (han si) - 1 o'clock\n• 두 시 삼십 분 (du si samsip bun) - 2:30\n• 오전 (ojeon) - AM\n• 오후 (ohu) - PM",
        },
        {
          title: "Time Words",
          content:
            "Useful time expressions:\n\n• 아침 (achim) - morning\n• 점심 (jeomsim) - lunch/noon\n• 저녁 (jeonyeok) - evening\n• 밤 (bam) - night\n• 지금 (jigeum) - now\n• 나중에 (najunge) - later\n• 항상 (hangsang) - always",
        },
      ],
    },
  },

  // ============================================
  // ELEMENTARY - GRAMMAR (문법)
  // ============================================
  {
    title: "Basic Sentence Structure",
    titleKo: "기본 문장 구조",
    description: "Understanding Korean sentence order (SOV)",
    level: "ELEMENTARY",
    category: "GRAMMAR",
    order: 11,
    estimatedMinutes: 25,
    xpReward: 20,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Subject-Object-Verb Order",
          content:
            "Korean follows SOV (Subject-Object-Verb) order, unlike English SVO:\n\nEnglish: I eat rice.\nKorean: 저는 밥을 먹어요. (I rice eat)\n\n• 저는 (jeoneun) - I (subject)\n• 밥을 (babeul) - rice (object)\n• 먹어요 (meogeoyo) - eat (verb)",
        },
        {
          title: "Particles",
          content:
            "Particles are attached to words to show their role:\n\n• 은/는 (eun/neun) - topic marker\n• 이/가 (i/ga) - subject marker\n• 을/를 (eul/reul) - object marker\n\n은/이 after consonants, 는/가/를 after vowels.",
        },
        {
          title: "Examples",
          content:
            "Practice sentences:\n\n• 저는 학생이에요 (jeoneun haksaeng-ieyo) - I am a student\n• 고양이가 자요 (goyangi-ga jayo) - The cat sleeps\n• 저는 커피를 마셔요 (jeoneun keopireul masyeoyo) - I drink coffee",
        },
      ],
    },
  },
  {
    title: "Topic and Subject Markers",
    titleKo: "은/는 과 이/가",
    description: "Master the difference between topic and subject particles",
    level: "ELEMENTARY",
    category: "GRAMMAR",
    order: 12,
    estimatedMinutes: 30,
    xpReward: 25,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Topic Marker: 은/는",
          content:
            "Used to mark the topic of a sentence:\n\n• Introduces a new topic\n• Contrasts with something else\n• General statements\n\n저는 미국 사람이에요.\n(As for me, I am American.)\n\n이것은 사과예요.\n(As for this, it is an apple.)",
        },
        {
          title: "Subject Marker: 이/가",
          content:
            "Used to mark the grammatical subject:\n\n• New information\n• Emphasis on 'who' or 'what'\n• Existence (있다/없다)\n\n누가 왔어요? 친구가 왔어요.\n(Who came? A friend came.)\n\n물이 있어요.\n(There is water.)",
        },
        {
          title: "Comparison",
          content:
            "The key difference:\n\n은/는 = 'As for X...' (topic, contrast)\n이/가 = 'X is the one that...' (subject, new info)\n\nExample:\n저는 학생이에요. (As for me, I'm a student.)\n제가 학생이에요. (I'm the one who is a student.)",
        },
      ],
    },
  },
  {
    title: "Verb Conjugation Basics",
    titleKo: "동사 활용 기초",
    description: "Learn how to conjugate Korean verbs",
    level: "ELEMENTARY",
    category: "GRAMMAR",
    order: 13,
    estimatedMinutes: 30,
    xpReward: 25,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Verb Stems",
          content:
            "Korean verbs end in -다. Remove it to get the stem:\n\n• 가다 (gada) → 가 (ga) - to go\n• 먹다 (meokda) → 먹 (meok) - to eat\n• 마시다 (masida) → 마시 (masi) - to drink\n• 공부하다 (gongbuhada) → 공부하 (gongbuha) - to study",
        },
        {
          title: "Present Tense: -아/어요",
          content:
            "Add -아요 if the last vowel is ㅏ or ㅗ, otherwise add -어요:\n\n• 가다 → 가 + 아요 → 가요 (I go)\n• 먹다 → 먹 + 어요 → 먹어요 (I eat)\n• 마시다 → 마시 + 어요 → 마셔요 (I drink)\n• 하다 → 해요 (special: 하 + 여요 = 해요)",
        },
        {
          title: "Common Verbs",
          content:
            "Practice with these common verbs:\n\n• 보다 (boda) → 봐요 (see/watch)\n• 오다 (oda) → 와요 (come)\n• 읽다 (ikda) → 읽어요 (read)\n• 쓰다 (sseuda) → 써요 (write)\n• 듣다 (deutda) → 들어요 (listen)\n• 자다 (jada) → 자요 (sleep)",
        },
      ],
    },
  },
  {
    title: "Past and Future Tense",
    titleKo: "과거와 미래 시제",
    description: "Learn to talk about the past and future",
    level: "ELEMENTARY",
    category: "GRAMMAR",
    order: 14,
    estimatedMinutes: 25,
    xpReward: 20,
    isPublished: true,
    content: {
      sections: [
        {
          title: "Past Tense: -았/었어요",
          content:
            "Add -았어요 if the last vowel is ㅏ or ㅗ, otherwise add -었어요:\n\n• 가다 → 갔어요 (went)\n• 먹다 → 먹었어요 (ate)\n• 마시다 → 마셨어요 (drank)\n• 하다 → 했어요 (did)",
        },
        {
          title: "Future Tense: -(으)ㄹ 거예요",
          content:
            "Add -ㄹ 거예요 after vowels, -을 거예요 after consonants:\n\n• 가다 → 갈 거예요 (will go)\n• 먹다 → 먹을 거예요 (will eat)\n• 공부하다 → 공부할 거예요 (will study)",
        },
        {
          title: "Examples in Context",
          content:
            "어제 뭐 했어요? (What did you do yesterday?)\n- 영화를 봤어요. (I watched a movie.)\n\n내일 뭐 할 거예요? (What will you do tomorrow?)\n- 친구를 만날 거예요. (I will meet a friend.)",
        },
      ],
    },
  },
];
