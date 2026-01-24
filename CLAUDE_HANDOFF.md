# CLAUDE AI 개발 인수인계 문서

> **중요**: 이 문서는 Claude AI가 hatuko 프로젝트 작업 시 반드시 참조해야 하는 인수인계 문서입니다.

---

## 🌍 다국어 지원 (i18n) - 최우선 적용 필수

### 핵심 규칙

**모든 사용자 대면 텍스트는 반드시 다국어를 적용해야 합니다.**

이 프로젝트는 **해외 사용자가 주요 타겟**이므로, 코드 작성 시 하드코딩된 텍스트 대신 번역 키를 사용해야 합니다.

### 지원 언어

| 코드 | 언어 | 파일 |
|------|------|------|
| `en` | English (기본) | `messages/en.json` |
| `ko` | 한국어 | `messages/ko.json` |
| `ja` | 日本語 | `messages/ja.json` |
| `zh-CN` | 简体中文 | `messages/zh-CN.json` |
| `zh-TW` | 繁體中文 | `messages/zh-TW.json` |
| `es` | Español | `messages/es.json` |

### 사용법

#### 1. 페이지 컴포넌트에서 번역 사용

```tsx
import { useTranslations } from "next-intl";
import { GetStaticPropsContext } from "next";
import { getI18nProps } from "@/lib/i18n";

export default function MyPage() {
  const t = useTranslations();

  return (
    <div>
      <h1>{t("nav.dashboard")}</h1>
      <p>{t("common.loading")}</p>
    </div>
  );
}

// 반드시 getStaticProps 또는 getServerSideProps에서 messages를 전달해야 함
export async function getStaticProps(context: GetStaticPropsContext) {
  return {
    props: {
      ...(await getI18nProps(context)),
    },
  };
}
```

#### 2. 동적 값이 있는 번역

```tsx
// messages/en.json
{
  "dashboard": {
    "dailyGoal": {
      "progress": "{current} of {goal} words"
    }
  }
}

// 컴포넌트에서
const t = useTranslations("dashboard");
t("dailyGoal.progress", { current: 5, goal: 10 }); // "5 of 10 words"
```

#### 3. 새로운 텍스트 추가 시

**잘못된 예:**
```tsx
<Button>Get Started</Button>
```

**올바른 예:**
```tsx
<Button>{t("landing.hero.cta")}</Button>
```

그리고 **모든 6개 언어 파일에 번역을 추가**해야 합니다:

```json
// messages/en.json
{ "landing": { "hero": { "cta": "Get Started" } } }

// messages/ko.json
{ "landing": { "hero": { "cta": "시작하기" } } }

// messages/ja.json
{ "landing": { "hero": { "cta": "始める" } } }

// ... 나머지 언어들
```

### 번역 키 구조

```
common.          # 공통 (loading, error, save, cancel, ...)
nav.             # 네비게이션 (home, dashboard, lessons, ...)
landing.         # 랜딩 페이지
login.           # 로그인 페이지
dashboard.       # 대시보드
lessons.         # 레슨 관련
vocabulary.      # 단어장 관련
flashcards.      # 플래시카드 관련
tutor.           # AI 튜터 관련
profile.         # 프로필/설정
errors.          # 에러 메시지
time.            # 시간 표시
```

### 언어 전환 컴포넌트

`LanguageSwitcher` 컴포넌트가 이미 구현되어 있습니다:

```tsx
import LanguageSwitcher from "@/components/common/LanguageSwitcher";

// 헤더나 네비게이션에 추가
<LanguageSwitcher />
```

---

## 📁 프로젝트 구조

```
hatuko/
├── messages/              # 🌍 번역 파일 (6개 언어)
│   ├── en.json
│   ├── ko.json
│   ├── ja.json
│   ├── zh-CN.json
│   ├── zh-TW.json
│   └── es.json
├── prisma/
│   ├── schema.prisma      # DB 스키마
│   ├── seed.ts            # 시드 데이터
│   └── data/              # 시드 데이터 파일
├── src/
│   ├── components/
│   │   ├── common/        # 공통 컴포넌트 (Layout, LanguageSwitcher, ...)
│   │   ├── ui/            # shadcn/ui 컴포넌트
│   │   └── ...
│   ├── hooks/             # 커스텀 훅
│   ├── lib/
│   │   ├── i18n.ts        # 🌍 다국어 유틸리티
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   └── tutorScripts.ts
│   ├── pages/
│   │   ├── api/           # API 라우트 (완성됨)
│   │   └── ...            # 페이지들
│   └── types/
└── todo/                  # 개발 가이드 문서
```

---

## ✅ 완료된 작업

### API 엔드포인트 (모두 구현됨)
- `/api/users` - 사용자 정보 GET/PUT
- `/api/users/progress` - 학습 진도 GET
- `/api/vocabulary` - 단어 CRUD
- `/api/lessons` - 레슨 관련
- `/api/flashcards/decks`, `/cards`, `/study` - 플래시카드
- `/api/tutor/chat`, `/scenarios`, `/sessions` - AI 튜터 (시뮬레이션)

### 다국어 설정 (완료 ✅)
- next-intl 설치 및 설정
- 6개 언어 번역 파일 생성 (en, ko, ja, zh-CN, zh-TW, es)
- LanguageSwitcher 컴포넌트
- **모든 페이지 다국어 적용 완료:**
  - `/` - 랜딩 페이지
  - `/login` - 로그인 페이지
  - `/dashboard` - 대시보드
  - `/lessons` - 레슨 목록
  - `/lessons/[id]` - 레슨 상세
  - `/vocabulary` - 단어장
  - `/flashcards` - 플래시카드 덱 목록
  - `/flashcards/study/[deckId]` - 플래시카드 학습
  - `/tutor` - AI 튜터
  - `/profile` - 프로필/설정
  - `Layout.tsx` - 공통 레이아웃
- middleware.ts로 로케일 감지 (쿠키/Accept-Language)

---

## ✅ API 연동 (완료)

### SWR 기반 API 훅 구현 (`/src/hooks/useApi.ts`)
- `useUserProgress` - 학습 진도
- `useUserProfile` - 사용자 프로필
- `useVocabulary` - 단어장 (CRUD)
- `useLessons` - 레슨 목록
- `useLesson` - 레슨 상세
- `useFlashcardDecks` - 플래시카드 덱 목록
- `useStudySession` - 학습 세션

### API 연동된 페이지들
- `/dashboard` - 사용자 진도 및 프로필 연동
- `/vocabulary` - 단어 추가/삭제/즐겨찾기 기능
- `/lessons` - 레슨 목록 및 상태
- `/lessons/[id]` - 레슨 완료 API
- `/flashcards` - 덱 생성/삭제
- `/flashcards/study/[deckId]` - 학습 결과 제출

---

## 🚧 남은 작업

### 번역 동기화 설정 (구현 완료 ✅)

Google Sheets 기반 번역 동기화 시스템이 구현되었습니다.

#### 초기 설정 방법

1. **현재 번역 내보내기**
   ```bash
   node translation-export.js
   ```
   `translations-export.csv` 파일이 생성됩니다.

2. **Google Cloud Console 설정**
   - [Google Cloud Console](https://console.cloud.google.com)에서 프로젝트 생성
   - Google Sheets API 활성화
   - 서비스 계정 생성 후 JSON 키 다운로드

3. **Google Sheets 설정**
   - 새 스프레드시트 생성
   - File > Import로 `translations-export.csv` 가져오기
   - 시트 이름을 `translations`로 변경
   - 서비스 계정 이메일에 편집 권한 부여

4. **.env.local에 환경변수 추가**
   ```env
   GOOGLE_SPREADSHEET_ID="스프레드시트_ID"
   GOOGLE_CLIENT_EMAIL="서비스계정@프로젝트.iam.gserviceaccount.com"
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   ```

#### 번역 동기화 실행

```bash
npm run translate
```

이 명령은:
- Google Sheets에서 번역 데이터를 가져옴
- `messages/` 폴더의 JSON 파일들을 업데이트
- 오늘 날짜로 백업 시트 생성

#### Google Sheets 구조

| key | en | ko | ja | zh-CN | zh-TW | es |
|-----|----|----|----|----|----|----|
| common.loading | Loading... | 로딩 중... | 読み込み中... | ... | ... | ... |
| dashboard.title | Dashboard | 대시보드 | ダッシュボード | ... | ... | ... |

### 기타
- 반응형 디자인 검증
- 에러 처리 개선
- 테스트
- AI 튜터 페이지 API 연동

---

## 📝 코드 작성 체크리스트

새로운 코드를 작성할 때 다음을 확인하세요:

- [ ] 모든 사용자 대면 텍스트에 `t()` 함수 사용
- [ ] 새 텍스트 추가 시 **6개 언어 파일 모두**에 번역 추가
- [ ] 페이지에 `getStaticProps` 또는 `getServerSideProps`에서 `getI18nProps` 호출
- [ ] TypeScript 타입 오류 없음
- [ ] `npm run build` 성공

---

## 🔑 환경 변수

```env
# .env.local
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="..."
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
```

---

## 📚 참고 문서

- 전체 프로젝트 가이드: `/todo/HATUKO_PROJECT_GUIDE copy.md`
- next-intl 문서: https://next-intl-docs.vercel.app/docs/getting-started/pages-router
- shadcn/ui: https://ui.shadcn.com/

---

**마지막 업데이트**: 2026-01-24
