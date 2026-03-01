import Link from "next/link";
import { Code2, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

/**
 * Footer 컴포넌트
 *
 * 페이지 최하단에 위치하는 푸터입니다.
 * - 로고 + 설명 문구
 * - 구분선
 * - 저작권 표시 + 기술 스택 언급
 */
export function Footer() {
  // 현재 연도를 자동으로 가져옴 (매년 수동 수정 불필요)
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="container mx-auto max-w-6xl px-4 py-12">

        {/* 상단: 로고 + 설명 */}
        <div className="flex flex-col items-center gap-4 text-center">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-neutral-900 hover:opacity-80 transition-opacity dark:text-white"
          >
            <Code2 className="size-5 text-blue-600" />
            <span>Claude Next.js StarterKit</span>
          </Link>
          <p className="text-sm text-neutral-500 max-w-md dark:text-neutral-400">
            Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui로 구축된
            웹 개발 스타터킷입니다.
          </p>
        </div>

        {/* 구분선 */}
        <Separator className="my-8" />

        {/* 하단: 저작권 + 기술 스택 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400">
          {/* 저작권 */}
          <p>
            © {currentYear} StarterKit. MIT License.
          </p>

          {/* 기술 스택 링크 */}
          <p className="flex items-center gap-1">
            Made with{" "}
            <Heart className="size-3.5 fill-red-500 text-red-500" />
            {" "}using{" "}
            <Link
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors underline underline-offset-4"
            >
              Next.js
            </Link>
            {" & "}
            <Link
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors underline underline-offset-4"
            >
              shadcn/ui
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}
