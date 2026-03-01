import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * HeroSection 컴포넌트
 *
 * 랜딩 페이지 최상단의 히어로(Hero) 영역입니다.
 * "Hero"란 페이지에서 가장 처음 눈에 들어오는 대표 영역을 뜻합니다.
 *
 * 구성:
 * 1. 배지 - "Next.js 15 + Tailwind v4" 안내
 * 2. 메인 제목 - 스타터킷 설명
 * 3. 부제목 - 기술 스택 소개
 * 4. CTA 버튼 - "시작하기" + "GitHub"
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-neutral-950">

      {/* 배경 그라디언트 효과 - 화면 중앙에 흐릿한 파란색 원형 */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-blue-50 blur-3xl opacity-60 dark:bg-blue-950 dark:opacity-20" />
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-24 sm:py-32">
        <div className="flex flex-col items-center text-center gap-8">

          {/* 1. 상단 배지 - 버전 정보 안내 */}
          <Badge variant="outline" className="gap-1.5 py-1 px-3">
            <span className="size-1.5 rounded-full bg-blue-500 animate-pulse" />
            Next.js 15 + Tailwind CSS v4
          </Badge>

          {/* 2. 메인 제목 */}
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl dark:text-white">
            빠르게 시작하는{" "}
            {/* span으로 강조색 적용 */}
            <span className="text-blue-600">웹 개발</span>
            {" "}스타터킷
          </h1>

          {/* 3. 부제목 */}
          <p className="max-w-2xl text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui를 기반으로{" "}
            처음부터 설정할 필요 없이 바로 개발을 시작하세요.
            다크모드, 타입 안전성, 모던 UI가 이미 포함되어 있습니다.
          </p>

          {/* 4. CTA(Call to Action) 버튼 영역 */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* 주요 버튼: 시작하기 */}
            <Button size="lg" asChild>
              <Link href="#features">
                시작하기
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            {/* 보조 버튼: GitHub */}
            <Button variant="outline" size="lg" asChild>
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="size-4" />
                GitHub에서 보기
              </Link>
            </Button>
          </div>

          {/* 기술 스택 아이콘 목록 */}
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 flex-wrap justify-center">
            {["Next.js 15", "TypeScript", "Tailwind v4", "shadcn/ui", "lucide-react"].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs dark:border-neutral-800 dark:bg-neutral-900"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
