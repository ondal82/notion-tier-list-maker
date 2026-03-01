import Link from "next/link";
import { Code2 } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";

/**
 * Header 컴포넌트
 *
 * 페이지 최상단에 고정(sticky)되는 헤더입니다.
 * - 왼쪽: 로고 + 사이트명
 * - 중앙: 네비게이션 메뉴 (데스크탑에서만 표시)
 * - 오른쪽: GitHub 링크 + 테마 토글 버튼
 *
 * sticky: 스크롤해도 항상 화면 상단에 고정
 * backdrop-blur: 스크롤 시 배경이 흐릿하게 처리됨 (모던한 느낌)
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/80">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">

        {/* 로고 영역 */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-neutral-900 hover:opacity-80 transition-opacity dark:text-white"
        >
          {/* Code2 아이콘: <> 모양의 코드 아이콘 */}
          <Code2 className="size-6 text-blue-600" />
          <span>StarterKit</span>
        </Link>

        {/* 네비게이션 메뉴 - 모바일에서는 숨김 (md:flex) */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#features"
            className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors dark:text-neutral-400 dark:hover:text-white"
          >
            기능
          </Link>
          <Link
            href="#tech-stack"
            className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors dark:text-neutral-400 dark:hover:text-white"
          >
            기술 스택
          </Link>
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors dark:text-neutral-400 dark:hover:text-white"
          >
            GitHub
          </Link>
        </nav>

        {/* 우측 버튼 영역 */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Link>
          </Button>
          {/* 다크/라이트 모드 전환 버튼 */}
          <ThemeToggle />
        </div>

      </div>
    </header>
  );
}
