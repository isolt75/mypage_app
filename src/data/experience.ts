export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export const experiences: Experience[] = [
  {
    company: "테크스타트업 A",
    role: "Frontend Lead Developer",
    period: "2022.03 — 현재",
    description: [
      "Next.js 기반 B2B SaaS 플랫폼 프론트엔드 설계 및 주도 개발",
      "디자인 시스템 구축으로 개발 생산성 40% 향상",
      "Core Web Vitals LCP 개선 (4.2s → 1.1s)",
    ],
  },
  {
    company: "에이전시 B",
    role: "Fullstack Developer",
    period: "2020.06 — 2022.02",
    description: [
      "다수의 기업 홈페이지 및 커머스 플랫폼 풀스택 개발",
      "React + Node.js 기반 관리자 대시보드 구축",
      "고객사 API 연동 및 성능 최적화 담당",
    ],
  },
  {
    company: "스타트업 C",
    role: "Frontend Developer",
    period: "2019.01 — 2020.05",
    description: [
      "Vue.js → React 마이그레이션 프로젝트 참여",
      "반응형 웹 UI 컴포넌트 라이브러리 개발",
      "사용자 행동 분석 기반 UX 개선 기여",
    ],
  },
];
