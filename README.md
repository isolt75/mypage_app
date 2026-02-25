# 프론트엔드 개발자 포트폴리오 기능 명세서

## 개요

- **형식**: Single Page Application (SPA), 세로 스크롤
- **대상**: 기업 채용 담당자, 클라이언트
- **스택**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **파일 기준**: `src/app/page.tsx`, `src/app/layout.tsx`

---

## 섹션 구성 (위→아래 스크롤 순서)

```
[Header/Nav] → [Hero] → [About] → [Skills] → [Experience] → [Contact] → [Footer]
```

---

## 1. Global Navigation (상단 고정 헤더)

**기능**

- 스크롤 시 배경 투명 → 반투명(blur) 전환 (glassmorphism)
- 섹션 링크 클릭 시 부드러운 스크롤(`scroll-behavior: smooth`)
- 현재 뷰포트 섹션에 해당하는 Nav 항목 활성화 표시 (`IntersectionObserver`)
- 모바일: 햄버거 메뉴 → 드로어(Drawer) 전환

**컴포넌트**: `src/components/layout/Header.tsx`

---

## 2. Hero 섹션

**기능**

- 이름, 직함(타이핑 애니메이션), 한 줄 소개 표시
- CTA 버튼 2개: `View Projects` (Experience 섹션으로 이동), `Contact Me` (Contact 섹션으로 이동)
- 이력서 다운로드 버튼 (`/public/resume.pdf` 링크)
- 배경: 그라디언트 또는 파티클 효과 (선택)

**컴포넌트**: `src/components/sections/Hero.tsx`

---

## 3. About 섹션

**기능**

- 프로필 사진 + 소개 텍스트 (2단 레이아웃)
- 주요 수치 강조: 경력 N년, 프로젝트 N개, 기술 N개 (카운터 애니메이션)
- GitHub / LinkedIn / 이메일 아이콘 링크

**컴포넌트**: `src/components/sections/About.tsx`

---

## 4. Skills 섹션

**기능**

- 카테고리별 기술 뱃지 그룹핑 (Frontend / Backend / DevOps / Tools)
- 각 기술 아이콘 + 이름 표시 (로고 SVG 사용)
- 숙련도 레벨 시각화 (바 또는 태그 방식 중 선택)

**컴포넌트**: `src/components/sections/Skills.tsx`

**데이터 파일**: `src/data/skills.ts`

---

## 5. Experience 섹션

**기능**

- 수직 타임라인 형태 (좌측 라인 + 우측 카드)
- 각 항목: 회사명, 직함, 기간, 담당 업무 요약 (bullet)
- 스크롤 진입 시 카드 fade-in 애니메이션

**컴포넌트**: `src/components/sections/Experience.tsx`

**데이터 파일**: `src/data/experience.ts`

---

## 6. Contact 섹션

**기능**

- 이름 / 이메일 / 메시지 입력 폼
- 클라이언트 사이드 유효성 검사 (필수값, 이메일 형식)
- 제출 시 이메일 발송 API 연동 (Next.js Route Handler: `src/app/api/contact/route.ts`)
- 전송 성공/실패 토스트 메시지 피드백
- 소셜 링크(GitHub, LinkedIn) 아이콘 버튼 병기

**컴포넌트**: `src/components/sections/Contact.tsx`

**API**: `src/app/api/contact/route.ts` (Nodemailer 또는 Resend 사용)

---

## 7. Footer

**기능**

- 저작권 표시, 상단으로 이동 버튼

**컴포넌트**: `src/components/layout/Footer.tsx`

---

## 공통 기술 사양

- **애니메이션**: `framer-motion` (섹션 진입 fade/slide)
- **아이콘**: `react-icons` 또는 `lucide-react`
- **폼 관리**: `react-hook-form` + `zod` (유효성 검사)
- **이메일 발송**: `resend` (API Key 환경변수 `.env.local`에 관리)
- **반응형**: Mobile-first, Tailwind 브레이크포인트 (`sm` / `md` / `lg`)
- **SEO**: `layout.tsx`에 `metadata` 객체 설정 (title, description, og:image)
- **접근성**: 시맨틱 HTML (`section`, `nav`, `main`), `aria-label`, 키보드 탐색 지원

---

## 디렉토리 구조

```
src/
├── app/
│   ├── api/contact/route.ts     # 이메일 발송 Route Handler
│   ├── layout.tsx               # 전역 레이아웃 + SEO metadata
│   └── page.tsx                 # 섹션 조합 진입점
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Experience.tsx
│       └── Contact.tsx
├── data/
│   ├── skills.ts
│   └── experience.ts
└── lib/
    └── utils.ts                 # 공통 유틸
```

---

## 환경 변수 (.env.local)

- `RESEND_API_KEY` — 이메일 발송 서비스 API Key
- `CONTACT_TO_EMAIL` — 수신할 이메일 주소
