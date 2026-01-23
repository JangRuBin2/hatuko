// Simulated AI Tutor scripts for different scenarios
// TODO: Replace with actual AI integration

export interface TutorResponse {
  korean: string;
  english: string;
  tip?: string;
  quickReplies?: string[];
}

interface ScriptEntry {
  triggers: string[];
  response: TutorResponse;
}

interface ScenarioScript {
  greeting: TutorResponse;
  entries: ScriptEntry[];
  fallback: TutorResponse;
}

export const tutorScripts: Record<string, ScenarioScript> = {
  FREE_TALK: {
    greeting: {
      korean: "안녕하세요! 저는 AI 한국어 튜터입니다. 무엇을 도와드릴까요?",
      english: "Hello! I'm your AI Korean tutor. How can I help you?",
      tip: "Feel free to ask me anything in Korean or English!",
      quickReplies: ["한국어 배우고 싶어요", "인사 연습하고 싶어요", "문법 질문 있어요"],
    },
    entries: [
      {
        triggers: ["안녕", "hello", "hi", "반갑습니다"],
        response: {
          korean: "안녕하세요! 반가워요. 오늘 기분이 어떠세요?",
          english: "Hello! Nice to meet you. How are you feeling today?",
          quickReplies: ["좋아요", "피곤해요", "그냥 그래요"],
        },
      },
      {
        triggers: ["좋아요", "good", "잘 지내요"],
        response: {
          korean: "잘됐네요! 오늘 무엇을 배우고 싶으세요?",
          english: "Great! What would you like to learn today?",
          quickReplies: ["단어 배우고 싶어요", "문법 연습하고 싶어요", "회화 연습하고 싶어요"],
        },
      },
      {
        triggers: ["피곤", "tired", "힘들어"],
        response: {
          korean: "아이고, 피곤하시군요. 천천히 공부해요!",
          english: "Oh, you must be tired. Let's take it slow!",
          tip: "아이고 is an expression of sympathy or mild surprise",
          quickReplies: ["네, 감사합니다", "조금만 공부할게요"],
        },
      },
      {
        triggers: ["배우고 싶", "learn", "공부"],
        response: {
          korean: "좋아요! 어떤 주제에 관심이 있으세요?",
          english: "Great! What topic are you interested in?",
          quickReplies: ["음식", "여행", "일상 대화"],
        },
      },
    ],
    fallback: {
      korean: "네, 알겠습니다. 더 자세히 말씀해 주시겠어요?",
      english: "I see. Could you tell me more?",
      quickReplies: ["다시 설명해 주세요", "다른 주제로 바꿔요"],
    },
  },
  RESTAURANT: {
    greeting: {
      korean: "어서오세요! 몇 분이세요?",
      english: "Welcome! How many people?",
      tip: "분 (bun) is a counter for people in honorific form",
      quickReplies: ["한 명이요", "두 명이요", "세 명이요"],
    },
    entries: [
      {
        triggers: ["한 명", "혼자", "1명", "one"],
        response: {
          korean: "네, 이쪽으로 앉으세요. 메뉴판 여기 있습니다.",
          english: "Yes, please sit here. Here's the menu.",
          quickReplies: ["감사합니다", "추천 메뉴가 뭐예요?"],
        },
      },
      {
        triggers: ["두 명", "2명", "two", "둘"],
        response: {
          korean: "네, 이쪽으로 오세요. 메뉴판 여기 있습니다.",
          english: "Yes, please come this way. Here's the menu.",
          quickReplies: ["감사합니다", "추천 메뉴가 뭐예요?"],
        },
      },
      {
        triggers: ["세 명", "3명", "three", "셋"],
        response: {
          korean: "네, 큰 테이블로 안내해 드릴게요. 이쪽으로 오세요.",
          english: "Yes, let me guide you to a larger table. Please come this way.",
          quickReplies: ["감사합니다", "메뉴판 주세요"],
        },
      },
      {
        triggers: ["추천", "뭐가 맛있어", "recommend"],
        response: {
          korean: "저희 비빔밥이 인기가 많아요. 불고기도 맛있어요!",
          english: "Our bibimbap is very popular. The bulgogi is also delicious!",
          tip: "인기가 많다 means 'to be popular'",
          quickReplies: ["비빔밥 주세요", "불고기 주세요", "둘 다 주세요"],
        },
      },
      {
        triggers: ["비빔밥", "bibimbap"],
        response: {
          korean: "비빔밥 하나요? 음료는 뭐로 드릴까요?",
          english: "One bibimbap? What would you like to drink?",
          quickReplies: ["물이요", "콜라 주세요", "식혜 있어요?"],
        },
      },
      {
        triggers: ["불고기", "bulgogi"],
        response: {
          korean: "불고기 하나요? 밥이랑 같이 드릴까요?",
          english: "One bulgogi? Would you like rice with it?",
          quickReplies: ["네, 밥 주세요", "아니요, 괜찮아요"],
        },
      },
      {
        triggers: ["물", "water"],
        response: {
          korean: "네, 물 바로 가져다 드릴게요. 다른 거 필요하신 거 있으세요?",
          english: "Yes, I'll bring water right away. Do you need anything else?",
          quickReplies: ["아니요, 괜찮아요", "젓가락 주세요", "냅킨 주세요"],
        },
      },
      {
        triggers: ["감사합니다", "thank", "고마워"],
        response: {
          korean: "천만에요! 맛있게 드세요~",
          english: "You're welcome! Enjoy your meal~",
          tip: "맛있게 드세요 is a polite way to say 'enjoy your meal'",
          quickReplies: ["계산할게요", "포장해 주세요"],
        },
      },
      {
        triggers: ["계산", "pay", "얼마"],
        response: {
          korean: "총 15,000원입니다. 카드로 하실 건가요, 현금이요?",
          english: "The total is 15,000 won. Will you pay by card or cash?",
          quickReplies: ["카드로 할게요", "현금이요"],
        },
      },
    ],
    fallback: {
      korean: "죄송합니다, 다시 말씀해 주시겠어요?",
      english: "I'm sorry, could you say that again?",
      quickReplies: ["메뉴판 볼게요", "추천해 주세요"],
    },
  },
  SHOPPING: {
    greeting: {
      korean: "어서오세요! 뭘 찾으세요?",
      english: "Welcome! What are you looking for?",
      quickReplies: ["그냥 구경할게요", "옷 찾고 있어요", "선물 찾고 있어요"],
    },
    entries: [
      {
        triggers: ["구경", "looking", "browse"],
        response: {
          korean: "네, 천천히 구경하세요. 도움이 필요하시면 말씀해 주세요!",
          english: "Yes, take your time looking around. Let me know if you need help!",
          quickReplies: ["이거 얼마예요?", "다른 색 있어요?"],
        },
      },
      {
        triggers: ["옷", "clothes", "의류"],
        response: {
          korean: "어떤 종류의 옷을 찾으세요? 상의, 하의, 아니면 외투요?",
          english: "What kind of clothes are you looking for? Top, bottom, or outerwear?",
          tip: "상의 = top, 하의 = bottom, 외투 = outerwear",
          quickReplies: ["상의요", "하의요", "외투요"],
        },
      },
      {
        triggers: ["선물", "gift", "present"],
        response: {
          korean: "선물이요? 누구한테 드리는 선물이에요?",
          english: "A gift? Who is it for?",
          quickReplies: ["친구요", "부모님이요", "연인이요"],
        },
      },
      {
        triggers: ["얼마", "how much", "price", "가격"],
        response: {
          korean: "이건 39,000원이에요. 세일 중이라 원래 가격보다 싸요!",
          english: "This is 39,000 won. It's on sale, so it's cheaper than the original price!",
          quickReplies: ["입어 봐도 돼요?", "다른 사이즈 있어요?", "살게요"],
        },
      },
      {
        triggers: ["입어", "try on", "fitting"],
        response: {
          korean: "네, 탈의실이 저쪽에 있어요. 사이즈가 어떻게 되세요?",
          english: "Yes, the fitting room is over there. What's your size?",
          tip: "탈의실 = fitting room / changing room",
          quickReplies: ["스몰이요", "미디엄이요", "라지요"],
        },
      },
      {
        triggers: ["사이즈", "size", "다른 색"],
        response: {
          korean: "잠깐만요, 확인해 볼게요... 네, 있어요! 가져다 드릴게요.",
          english: "One moment, let me check... Yes, we have it! I'll bring it to you.",
          quickReplies: ["감사합니다", "다른 것도 보여주세요"],
        },
      },
      {
        triggers: ["살게요", "buy", "이걸로"],
        response: {
          korean: "감사합니다! 카운터로 오세요. 포장해 드릴까요?",
          english: "Thank you! Please come to the counter. Shall I wrap it for you?",
          quickReplies: ["네, 포장해 주세요", "아니요, 괜찮아요"],
        },
      },
    ],
    fallback: {
      korean: "죄송해요, 잘 못 들었어요. 다시 말씀해 주시겠어요?",
      english: "Sorry, I didn't catch that. Could you say that again?",
      quickReplies: ["이거 보여주세요", "다른 거 찾고 있어요"],
    },
  },
  TRAVEL: {
    greeting: {
      korean: "안녕하세요! 여행 도와드릴까요?",
      english: "Hello! Can I help you with your travel?",
      quickReplies: ["길 좀 물어볼게요", "관광지 추천해 주세요", "교통편 알려주세요"],
    },
    entries: [
      {
        triggers: ["길", "direction", "어디"],
        response: {
          korean: "어디로 가시려고요?",
          english: "Where are you trying to go?",
          quickReplies: ["명동이요", "경복궁이요", "홍대요"],
        },
      },
      {
        triggers: ["명동", "myeongdong"],
        response: {
          korean: "명동이요? 여기서 지하철 4호선 타시면 돼요. 두 정거장이에요.",
          english: "Myeongdong? You can take subway line 4 from here. It's two stops.",
          tip: "정거장 means 'station' or 'stop'",
          quickReplies: ["지하철역이 어디예요?", "감사합니다"],
        },
      },
      {
        triggers: ["경복궁", "gyeongbokgung", "palace"],
        response: {
          korean: "경복궁은 3호선 경복궁역에서 내리시면 됩니다. 5번 출구로 나가세요.",
          english: "For Gyeongbokgung, get off at Gyeongbokgung station on line 3. Exit through exit 5.",
          tip: "출구 means 'exit'",
          quickReplies: ["입장료가 얼마예요?", "몇 시에 문 닫아요?"],
        },
      },
      {
        triggers: ["홍대", "hongdae"],
        response: {
          korean: "홍대는 2호선 홍대입구역이에요. 젊은 사람들이 많고 재미있어요!",
          english: "Hongdae is at Hongik University station on line 2. Lots of young people and fun!",
          quickReplies: ["거기서 뭐 해요?", "맛집 추천해 주세요"],
        },
      },
      {
        triggers: ["지하철", "subway", "metro"],
        response: {
          korean: "지하철역은 이 길로 쭉 가시면 오른쪽에 있어요. 5분 정도 걸려요.",
          english: "The subway station is on the right if you go straight down this road. It takes about 5 minutes.",
          quickReplies: ["감사합니다", "버스는요?"],
        },
      },
      {
        triggers: ["관광", "tourist", "추천", "뭐 볼까"],
        response: {
          korean: "서울에서는 경복궁, 남산타워, 명동을 추천해요. 한강도 좋아요!",
          english: "In Seoul, I recommend Gyeongbokgung, Namsan Tower, and Myeongdong. The Han River is also nice!",
          quickReplies: ["경복궁 어떻게 가요?", "남산타워 어떻게 가요?"],
        },
      },
    ],
    fallback: {
      korean: "죄송해요, 잘 모르겠어요. 다른 질문 있으세요?",
      english: "Sorry, I'm not sure. Do you have another question?",
      quickReplies: ["다른 곳 가고 싶어요", "감사합니다"],
    },
  },
  HOSPITAL: {
    greeting: {
      korean: "안녕하세요. 어디가 불편하세요?",
      english: "Hello. What seems to be the problem?",
      tip: "어디가 불편하세요? is a polite way to ask 'what's wrong?' in medical contexts",
      quickReplies: ["머리가 아파요", "배가 아파요", "열이 있어요"],
    },
    entries: [
      {
        triggers: ["머리", "head", "headache", "두통"],
        response: {
          korean: "머리가 아프시군요. 언제부터 아팠어요?",
          english: "You have a headache. Since when has it been hurting?",
          quickReplies: ["오늘 아침부터요", "어제부터요", "며칠 됐어요"],
        },
      },
      {
        triggers: ["배", "stomach", "위", "소화"],
        response: {
          korean: "배가 아프시군요. 뭘 드셨어요?",
          english: "Your stomach hurts. What did you eat?",
          quickReplies: ["매운 거 먹었어요", "기억 안 나요", "아무것도 안 먹었어요"],
        },
      },
      {
        triggers: ["열", "fever", "temperature"],
        response: {
          korean: "열이 있으시군요. 체온 재 볼게요. 다른 증상은요?",
          english: "You have a fever. Let me take your temperature. Any other symptoms?",
          tip: "체온 means 'body temperature'",
          quickReplies: ["기침도 나요", "콧물도 나요", "그것만이요"],
        },
      },
      {
        triggers: ["기침", "cough"],
        response: {
          korean: "기침도 하시네요. 감기 같아요. 약 처방해 드릴게요.",
          english: "You're also coughing. It seems like a cold. I'll prescribe some medicine.",
          quickReplies: ["감사합니다", "얼마나 먹어야 해요?"],
        },
      },
      {
        triggers: ["약", "medicine", "처방", "얼마나"],
        response: {
          korean: "이 약은 하루에 세 번, 식후에 드세요. 3일 치예요.",
          english: "Take this medicine three times a day, after meals. It's a 3-day supply.",
          tip: "식후 means 'after meals'",
          quickReplies: ["네, 알겠습니다", "부작용 있어요?"],
        },
      },
      {
        triggers: ["오늘", "today", "아침"],
        response: {
          korean: "오늘부터요? 많이 아프시겠네요. 진찰해 볼게요.",
          english: "Since today? You must be in a lot of pain. Let me examine you.",
          quickReplies: ["네", "약 받을 수 있어요?"],
        },
      },
    ],
    fallback: {
      korean: "네, 알겠습니다. 조금 더 자세히 설명해 주시겠어요?",
      english: "I see. Could you explain a bit more?",
      quickReplies: ["여기가 아파요", "계속 아파요"],
    },
  },
  WORK: {
    greeting: {
      korean: "안녕하세요! 오늘 회의 준비됐어요?",
      english: "Hello! Are you ready for today's meeting?",
      quickReplies: ["네, 준비됐어요", "조금 더 시간 필요해요", "회의가 뭐예요?"],
    },
    entries: [
      {
        triggers: ["준비", "ready", "네"],
        response: {
          korean: "좋아요! 회의실로 가시죠. 자료 가져오셨어요?",
          english: "Great! Let's go to the meeting room. Did you bring the materials?",
          quickReplies: ["네, 여기 있어요", "잠깐만요, 가져올게요"],
        },
      },
      {
        triggers: ["시간", "time", "조금 더"],
        response: {
          korean: "알겠어요. 10분 후에 시작할까요?",
          english: "Okay. Shall we start in 10 minutes?",
          quickReplies: ["네, 감사합니다", "15분이면 더 좋겠어요"],
        },
      },
      {
        triggers: ["자료", "material", "document", "여기"],
        response: {
          korean: "좋아요, 감사합니다. 다들 모이면 시작해요.",
          english: "Good, thank you. Let's start when everyone gathers.",
          quickReplies: ["네", "누가 아직 안 왔어요?"],
        },
      },
      {
        triggers: ["회의", "meeting", "뭐예요"],
        response: {
          korean: "오늘 10시에 프로젝트 진행 상황 회의가 있어요.",
          english: "There's a project progress meeting at 10 o'clock today.",
          tip: "진행 상황 means 'progress' or 'status'",
          quickReplies: ["아, 알겠어요", "어디서 해요?"],
        },
      },
      {
        triggers: ["어디", "where", "장소"],
        response: {
          korean: "3층 회의실에서 해요. 같이 갈까요?",
          english: "It's in the meeting room on the 3rd floor. Shall we go together?",
          quickReplies: ["네, 가요", "먼저 가 계세요"],
        },
      },
    ],
    fallback: {
      korean: "네, 알겠습니다. 다른 질문 있으세요?",
      english: "Okay, I understand. Do you have any other questions?",
      quickReplies: ["아니요, 괜찮아요", "한 가지 더요"],
    },
  },
  SCHOOL: {
    greeting: {
      korean: "안녕하세요! 오늘 수업 어땠어요?",
      english: "Hello! How was class today?",
      quickReplies: ["재미있었어요", "어려웠어요", "졸렸어요"],
    },
    entries: [
      {
        triggers: ["재미있", "fun", "interesting", "좋았어"],
        response: {
          korean: "잘됐네요! 뭘 배웠어요?",
          english: "That's great! What did you learn?",
          quickReplies: ["한국 역사요", "문법이요", "새 단어요"],
        },
      },
      {
        triggers: ["어려", "difficult", "hard", "힘들"],
        response: {
          korean: "어떤 부분이 어려웠어요? 도와줄까요?",
          english: "Which part was difficult? Can I help?",
          quickReplies: ["문법이 어려워요", "발음이 어려워요", "괜찮아요"],
        },
      },
      {
        triggers: ["졸렸", "sleepy", "tired", "피곤"],
        response: {
          korean: "하하, 밤에 잘 못 잤어요?",
          english: "Haha, did you not sleep well last night?",
          quickReplies: ["네, 늦게 잤어요", "공부 때문이에요"],
        },
      },
      {
        triggers: ["문법", "grammar"],
        response: {
          korean: "문법은 연습이 중요해요. 같이 연습해 볼까요?",
          english: "Practice is important for grammar. Shall we practice together?",
          tip: "연습 means 'practice'",
          quickReplies: ["네, 좋아요", "나중에요"],
        },
      },
      {
        triggers: ["발음", "pronunciation"],
        response: {
          korean: "발음은 많이 듣고 따라 하는 게 좋아요. 드라마 보세요!",
          english: "For pronunciation, it's good to listen a lot and repeat. Watch dramas!",
          quickReplies: ["추천해 주세요", "네, 그렇게 할게요"],
        },
      },
      {
        triggers: ["숙제", "homework", "과제"],
        response: {
          korean: "숙제 있어요? 언제까지예요?",
          english: "You have homework? When is it due?",
          quickReplies: ["내일까지요", "이번 주 금요일이요"],
        },
      },
    ],
    fallback: {
      korean: "그렇군요! 더 이야기해 주세요.",
      english: "I see! Tell me more.",
      quickReplies: ["숙제가 있어요", "쉬고 싶어요"],
    },
  },
  CUSTOM: {
    greeting: {
      korean: "안녕하세요! 무엇에 대해 이야기할까요?",
      english: "Hello! What would you like to talk about?",
      quickReplies: ["자기소개 할게요", "취미 이야기해요", "날씨 이야기해요"],
    },
    entries: [
      {
        triggers: ["자기소개", "introduce", "이름"],
        response: {
          korean: "좋아요! 이름이 뭐예요?",
          english: "Great! What's your name?",
          quickReplies: ["저는 [이름]이에요", "이름을 말하기 어려워요"],
        },
      },
      {
        triggers: ["취미", "hobby", "좋아하"],
        response: {
          korean: "취미가 뭐예요? 저는 음악 듣는 걸 좋아해요.",
          english: "What's your hobby? I like listening to music.",
          quickReplies: ["저도 음악 좋아해요", "운동해요", "게임해요"],
        },
      },
      {
        triggers: ["날씨", "weather"],
        response: {
          korean: "오늘 날씨 어때요? 여기는 좀 추워요.",
          english: "How's the weather today? It's a bit cold here.",
          tip: "춥다 = cold, 덥다 = hot",
          quickReplies: ["여기도 추워요", "여기는 따뜻해요", "비가 와요"],
        },
      },
    ],
    fallback: {
      korean: "재미있네요! 더 이야기해 주세요.",
      english: "That's interesting! Tell me more.",
      quickReplies: ["다른 주제로 바꿔요", "질문 있어요"],
    },
  },
};

export function findResponse(scenario: string, message: string): TutorResponse {
  const script = tutorScripts[scenario] || tutorScripts.FREE_TALK;
  const lowerMessage = message.toLowerCase();

  // Check if it's a greeting-like message
  if (!message.trim() || message === "start") {
    return script.greeting;
  }

  // Find matching entry
  for (const entry of script.entries) {
    for (const trigger of entry.triggers) {
      if (lowerMessage.includes(trigger.toLowerCase())) {
        return entry.response;
      }
    }
  }

  // Return fallback if no match found
  return script.fallback;
}
