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

### 다국어 설정
- next-intl 설치 및 설정
- 6개 언어 번역 파일 생성 (en, ko, ja, zh-CN, zh-TW, es)
- LanguageSwitcher 컴포넌트
- 랜딩 페이지 다국어 적용

---

## 🚧 남은 작업

### 다국어 적용이 필요한 페이지들

다음 페이지들에 `useTranslations` 훅과 `getStaticProps`/`getServerSideProps`를 추가해야 합니다:

1. `/login` - 로그인 페이지
2. `/dashboard` - 대시보드
3. `/lessons` - 레슨 목록
4. `/lessons/[id]` - 레슨 상세
5. `/vocabulary` - 단어장
6. `/flashcards` - 플래시카드 덱 목록
7. `/flashcards/study/[deckId]` - 플래시카드 학습
8. `/tutor` - AI 튜터
9. `/profile` - 프로필/설정
10. `Layout.tsx` - 공통 레이아웃 (네비게이션 메뉴)

### API 연동

현재 페이지들은 UI만 있고 API 호출이 연결되어 있지 않습니다. 각 페이지에서:
- `fetch` 또는 `useSWR`로 API 호출 추가
- 로딩/에러 상태 처리
- 데이터 표시

### 기타
- 반응형 디자인 검증
- 에러 처리 개선
- 테스트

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

**마지막 업데이트**: 2025-01-23
