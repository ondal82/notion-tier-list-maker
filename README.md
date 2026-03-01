# Claude Next.js Starter Kit

Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui를 기반으로 한 웹 개발 스타터킷입니다.

## 기술 스택

- **Next.js 15** - React 풀스택 프레임워크 (Turbopack 기본 내장)
- **TypeScript** - 타입 안전한 JavaScript
- **Tailwind CSS v4** - 유틸리티 기반 CSS 프레임워크 (config 파일 불필요)
- **shadcn/ui** - 재사용 가능한 UI 컴포넌트
- **lucide-react** - 아름다운 아이콘 라이브러리
- **next-themes** - 다크/라이트 모드 지원

## 시스템 요구사항

- **Node.js 20.9+** (Next.js 15 공식 요구사항)
- npm 또는 pnpm

## 시작하기

### 1. 환경 변수 설정

```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 열고 필요한 값을 입력하세요.

### 2. 개발 서버 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 사용 가능한 명령어

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 (Turbopack 자동 적용) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 실행 |
| `npm run lint` | ESLint 검사 |
| `npm run lint:fix` | ESLint 자동 수정 |

## 프로젝트 구조

```
src/
├── app/
│   ├── globals.css      # Tailwind v4 설정 + CSS 변수
│   ├── layout.tsx       # 루트 레이아웃 (ThemeProvider)
│   └── page.tsx         # 메인 랜딩 페이지
├── components/
│   ├── ui/              # shadcn/ui 기본 컴포넌트
│   ├── common/          # 공통 레이아웃 컴포넌트
│   └── sections/        # 페이지 섹션 컴포넌트
├── lib/
│   └── utils.ts         # cn() 유틸리티 함수
└── types/
    └── index.ts         # 공통 TypeScript 타입
```

## shadcn/ui 컴포넌트 추가하기

```bash
npx shadcn@latest add [컴포넌트명]
# 예시: npx shadcn@latest add dialog
```

## 라이선스

MIT
