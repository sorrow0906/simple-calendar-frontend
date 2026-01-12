# 나만의 캘린더 (Frontend)

이 프로젝트는 **React + TypeScript + Vite**를 사용하여 구축된 캘린더 애플리케이션의 프론트엔드 부분입니다.
프리미엄 글래스모피즘(Glassmorphism) 디자인이 적용되어 있으며, 사용자 개인별 일정 관리 기능을 제공합니다.

## ✨ 주요 기능

*   **📅 월간 캘린더 뷰**: 달력 형태로 일정을 한눈에 확인할 수 있습니다.
*   **📝 할일 및 세부 일정 관리**:
    *   **할일(Todo)**: 체크박스로 간단하게 완료 여부를 관리할 수 있습니다.
    *   **세부 일정**: 시간, 장소, 설명 등을 포함한 상세 일정을 등록할 수 있습니다.
*   **🔐 사용자 인증**: 로그인 및 회원가입 기능을 통해 개인별로 분리된 일정을 관리합니다.
*   **🇰🇷 완벽한 한글 지원**: 모든 UI와 날짜 포맷이 한국어에 최적화되어 있습니다.
*   **🎨 프리미엄 UI**: 다크 모드 기반의 세련된 글래스모피즘 디자인을 적용했습니다.

## 🛠️ 기술 스택

*   **Framework**: React 18
*   **Language**: TypeScript
*   **Build Tool**: Vite
*   **Styling**: Vanilla CSS (Custom Variables & Glassmorphism)
*   **State Management**: Context API (AuthContext)
*   **HTTP Client**: Fetch API (with Custom Wrapper)

## 🚀 시작하기

### 1. 패키지 설치
프로젝트 폴더에서 다음 명령어를 실행하여 의존성을 설치합니다.
```bash
npm install
```

### 2. 개발 서버 실행
다음 명령어로 프론트엔드 개발 서버를 실행합니다.
```bash
npm run dev
```
브라우저에서 `http://localhost:5174`로 접속하여 확인합니다.

## 📁 프로젝트 구조

```
src/
├── components/         # UI 컴포넌트
│   ├── Calendar.tsx    # 캘린더 메인 컴포넌트
│   ├── EventForm.tsx   # 일정 등록/수정 팝업 (할일/세부일정 탭)
│   ├── Login.tsx       # 로그인 페이지
│   └── Signup.tsx      # 회원가입 페이지
├── context/
│   └── AuthContext.tsx # 인증 상태 관리 (로그인 세션 등)
├── api.ts              # 백엔드 연동 API 함수 모음
├── types.ts            # TypeScript 타입 정의 (Event, User 등)
├── App.tsx             # 메인 앱 컴포넌트 (라우팅 및 레이아웃)
└── index.css           # 전역 스타일 및 디자인 시스템 변수
```

## ⚠️ 주의사항

*   이 프론트엔드는 **Spring Boot 백엔드 서버(포트 8081)**가 실행 중이어야 정상적으로 작동합니다.
*   백엔드 서버가 켜져 있지 않으면 로그인 및 일정 로딩이 실패할 수 있습니다.
