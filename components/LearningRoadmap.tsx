"use client";

import { useEffect, useMemo, useState } from "react";

type Track = "foundation" | "fullstack" | "commerce" | "security" | "wrapup";
type Week = {
  week: number;
  title: string;
  summary: string;
  topics: string[];
  track: Track;
  status?: string;
};

const STORAGE_KEY = "yh-learning-progress-v1";

const tracks: { id: "all" | Track; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "foundation", label: "웹 개발 기초" },
  { id: "fullstack", label: "CRUD · 인증" },
  { id: "commerce", label: "고급 기능" },
  { id: "security", label: "웹 보안" },
  { id: "wrapup", label: "마무리" },
];

const weeks: Week[] = [
  { week: 1, title: "강의 개요와 풀스택 웹의 발전 방향", summary: "정적 HTML부터 SPA, SSR·SSG, RSC까지 웹 개발 구조의 변화를 살펴봅니다.", topics: ["React · Next.js · Tailwind · MongoDB · Auth.js 기술 스택", "SPA / SSR / SSG / React Server Components", "웹 서비스 보안의 필요성"], track: "foundation" },
  { week: 2, title: "주요 기술 스택과 개발환경 구축", summary: "각 기술의 역할과 선택 이유를 비교하고 개발환경과 MongoDB Atlas를 준비합니다.", topics: ["Node.js · Git · VS Code", "MongoDB Atlas와 Connection String", ".env.local을 이용한 환경변수 관리"], track: "foundation" },
  { week: 3, title: "Next.js 프로젝트 구조 이해", summary: "App Router와 컴포넌트 경계를 이해하고 첫 프로젝트를 배포합니다.", topics: ["Next.js 16 · TypeScript · Tailwind CSS", "File-based Routing", "Server / Client Component와 useState", "GitHub 연동 및 Vercel 배포"], track: "foundation" },
  { week: 4, title: "Next.js 핵심 기능 심화", summary: "동적 라우팅과 서버 데이터 처리, 사용자 동작을 연결합니다.", topics: ["Dynamic Route와 notFound()", "Server Component 데이터 페칭과 loading.tsx", "Server Action과 Route Handler", "재사용 Button 컴포넌트"], track: "foundation" },
  { week: 5, title: "공지사항 게시판 프로젝트", summary: "폼 제출, 공통 컴포넌트, 목록·상세·글쓰기 흐름을 하나의 앱으로 연결합니다.", topics: ["게시판 CRUD 구조", "form action과 useFormStatus", "공통 헤더와 컴포넌트 재사용", "Git 브랜치와 Pull Request"], track: "fullstack" },
  { week: 6, title: "MongoDB 연동과 실제 CRUD", summary: "임시 데이터를 MongoDB와 Mongoose 기반 데이터 계층으로 교체합니다.", topics: ["MongoDB Atlas 연결", "Mongoose Schema / Model", "데이터 저장·조회", "DB 연결 캐싱과 에러 처리"], track: "fullstack" },
  { week: 7, title: "인증 기초", summary: "회원가입과 로그인을 구현하고 안전한 비밀번호 저장과 세션 흐름을 익힙니다.", topics: ["Auth.js Credentials Provider", "bcrypt 비밀번호 해싱", "JWT 세션 쿠키", "회원가입·로그인·로그아웃"], track: "fullstack" },
  { week: 8, title: "중간고사 및 프로젝트 기획", summary: "전반부 학습 내용을 점검하고 팀 프로젝트 기획을 발표합니다.", topics: ["기술 스택 이해도 점검", "팀 프로젝트 기획 및 발표", "개인 포트폴리오 초안"], track: "fullstack", status: "중간 평가" },
  { week: 9, title: "인증 완성과 권한 관리", summary: "로그인 여부뿐 아니라 역할과 데이터 소유권까지 서버에서 확인합니다.", topics: ["RBAC: user / admin 역할", "라우트와 Server Action의 권한 검사", "소유권 기반 접근 제어", "Defense in Depth"], track: "fullstack" },
  { week: 10, title: "쇼핑몰 고급 예제와 장바구니", summary: "인증·DB 구조를 재사용하며 장바구니와 서버 측 검증을 구현합니다.", topics: ["상품 카탈로그", "httpOnly 쿠키 장바구니", "수량·재고 검증", "클라이언트 입력값 신뢰 금지"], track: "commerce" },
  { week: 11, title: "주문 처리와 재고 관리", summary: "주문 생성과 사용자별 주문 조회, 동시 요청을 고려한 재고 처리를 다룹니다.", topics: ["주문 내역과 가격 스냅샷", "MongoDB 원자적 연산($inc)", "사용자별 주문 소유권 확인", "IDOR 위험 이해"], track: "commerce" },
  { week: 12, title: "OWASP 웹 보안 개론", summary: "취약한 코드가 실제로 어떻게 악용되는지 교육용 환경에서 확인합니다.", topics: ["OWASP Top 10", "Stored XSS 재현", "시크릿 노출 사례", "코드 리뷰와 보안 점검의 필요성"], track: "security" },
  { week: 13, title: "XSS·시크릿 수정과 NoSQL Injection 방어", summary: "취약점을 수정하고 입력 검증과 소유권 확인을 코드에 적용합니다.", topics: ["React의 안전한 텍스트 렌더링", "환경변수와 fail-fast 설정", "NoSQL Injection 방어", "IDOR 재현 및 권한 확인"], track: "security" },
  { week: 14, title: "Rate Limiting과 보안 거버넌스", summary: "로그인 시도 제한과 HTTP 보안 헤더를 적용하고 보안 점검 체계를 살펴봅니다.", topics: ["Brute-force / Credential Stuffing", "Fixed Window Rate Limiting", "HTTP Security Headers", "체크리스트·시크릿 스캐닝·코드 리뷰"], track: "security" },
  { week: 15, title: "최종 발표와 학기 총정리", summary: "학기 중 구현한 결과물과 보안 개선 경험을 정리합니다.", topics: ["1~14주차 과제와 결과물 정리", "포트폴리오 완성 및 배포", "구현 내용과 보안 방어 설명"], track: "wrapup", status: "최종 정리" },
];

export default function LearningRoadmap() {
  const [filter, setFilter] = useState<(typeof tracks)[number]["id"]>("all");
  const [completed, setCompleted] = useState<number[]>([]);
  const [openWeek, setOpenWeek] = useState<number | null>(1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCompleted(parsed.filter((value): value is number => Number.isInteger(value) && value >= 1 && value <= 15));
        }
      }
    } catch {
      // 저장 정보가 없거나 손상된 경우 체크하지 않은 상태로 시작합니다.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed, ready]);

  const filteredWeeks = useMemo(
    () => weeks.filter((week) => filter === "all" || week.track === filter),
    [filter]
  );
  const percent = Math.round((completed.length / weeks.length) * 100);

  function toggleCompleted(week: number) {
    setCompleted((current) => current.includes(week)
      ? current.filter((value) => value !== week)
      : [...current, week].sort((a, b) => a - b));
  }

  return (
    <div className="roadmap">
      <div className="roadmap-progress">
        <div className="roadmap-progress-copy">
          <div><small>MY LEARNING CHECK</small><strong>{completed.length}<span> / 15주 완료</span></strong></div>
          <b>{percent}%</b>
        </div>
        <div className="roadmap-progress-track"><span style={{ width: `${percent}%` }} /></div>
        <p>완료한 주차를 표시하면 이 브라우저에 진행 상황이 저장됩니다.</p>
      </div>

      <div className="roadmap-filters" aria-label="학습 주차 필터">
        {tracks.map((track) => (
          <button type="button" key={track.id} className={filter === track.id ? "active" : ""} onClick={() => setFilter(track.id)}>
            {track.label}
          </button>
        ))}
      </div>

      <div className="roadmap-list">
        {filteredWeeks.map((week) => {
          const isDone = completed.includes(week.week);
          const isOpen = openWeek === week.week;
          return (
            <article className={`roadmap-item ${isDone ? "is-complete" : ""} ${isOpen ? "is-open" : ""}`} key={week.week}>
              <button className="roadmap-toggle" type="button" aria-expanded={isOpen} onClick={() => setOpenWeek(isOpen ? null : week.week)}>
                <span className="roadmap-week">W{String(week.week).padStart(2, "0")}</span>
                <span className="roadmap-main"><strong>{week.title}</strong><small>{week.summary}</small></span>
                {week.status && <span className="roadmap-status">{week.status}</span>}
                <span className="roadmap-chevron">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="roadmap-details">
                  <ul>{week.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                  <button type="button" className="roadmap-done" onClick={() => toggleCompleted(week.week)}>
                    <span>{isDone ? "✓" : "+"}</span>{isDone ? "학습 완료 취소" : "이 주차 학습 완료"}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
