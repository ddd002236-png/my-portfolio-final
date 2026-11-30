# 유한서 개인 포트폴리오

Next.js App Router와 React 기반의 개인 포트폴리오입니다. 수업에서 다룬 웹 개발·데이터 관리·인증·보안 주제를 개인 학습 기록과 인터랙티브 기능으로 정리했습니다.

## 포함된 기능

- 프로젝트 소개: 강의 개인 실습 프로젝트의 GitHub 및 Vercel 배포 링크
- 학습 로드맵: 1~15주차 학습 주제, 주차별 필터 및 완료 체크(브라우저 localStorage 저장)
- 보안 체험: HTML 특수문자 이스케이프 결과를 확인하는 안전한 XSS 출력 데모
- 개인 작업 공간: 작업 추가·수정·삭제·검색·상태 필터·진행률 표시(브라우저 localStorage 저장)
- 기존 실습 페이지: 회원가입·로그인, 공지사항, 상품 관련 페이지

## 실행 방법

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Windows 명령 프롬프트(CMD)에서는 환경변수 파일을 복사할 때 다음 명령을 사용할 수 있습니다.

```cmd
copy .env.local.example .env.local
```

`.env.local`에 본인의 MongoDB Atlas 접속 문자열과 Auth.js 시크릿을 설정해야 MongoDB 및 인증 기능을 사용할 수 있습니다.

- `MONGODB_URI`: MongoDB Atlas 연결 문자열
- `AUTH_SECRET`: Auth.js 세션 서명에 사용할 비밀 값 (`npx auth secret`으로 생성 가능)

실제 접속 정보가 담긴 `.env.local`은 Git에 커밋하지 마세요. 배포 환경에도 동일한 환경변수를 별도로 등록해야 합니다.

## 참고

학습 완료 표시와 개인 작업 목록은 현재 브라우저의 `localStorage`에 저장됩니다. 서버 DB나 다른 기기와 동기화되는 기능은 아닙니다. 보안 체험은 출력 인코딩 원리를 보여주는 교육용 예시이며, 완전한 취약점 진단 도구가 아닙니다.
