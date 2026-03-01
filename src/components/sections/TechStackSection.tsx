import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { TechStack } from "@/types";

/**
 * 기술 스택 데이터 정의
 *
 * 각 기술의 공식 문서 링크, 설명, 버전 배지를 포함합니다.
 */
const techStacks: TechStack[] = [
  {
    name: "Next.js",
    description:
      "React 기반 풀스택 프레임워크. App Router, Server Components, API Routes를 지원합니다.",
    badge: "v15",
    href: "https://nextjs.org",
  },
  {
    name: "TypeScript",
    description:
      "JavaScript에 타입 시스템을 추가한 언어. 코드 작성 시 실수를 미리 발견하고 IDE 자동완성을 강화합니다.",
    badge: "v5",
    href: "https://www.typescriptlang.org",
  },
  {
    name: "Tailwind CSS",
    description:
      "유틸리티 클래스 기반 CSS 프레임워크. v4에서는 설정 파일 없이 CSS 파일만으로 동작합니다.",
    badge: "v4",
    href: "https://tailwindcss.com",
  },
  {
    name: "shadcn/ui",
    description:
      "Radix UI와 Tailwind CSS로 만든 재사용 가능한 컴포넌트 모음. 코드를 직접 소유하는 방식이 특징입니다.",
    badge: "latest",
    href: "https://ui.shadcn.com",
  },
  {
    name: "lucide-react",
    description:
      "500개 이상의 아름답고 일관된 아이콘 라이브러리. React 컴포넌트 형태로 쉽게 사용할 수 있습니다.",
    badge: "latest",
    href: "https://lucide.dev",
  },
  {
    name: "next-themes",
    description:
      "Next.js를 위한 다크모드/라이트모드 테마 관리 라이브러리. 시스템 설정 자동 감지를 지원합니다.",
    badge: "latest",
    href: "https://github.com/pacocoursey/next-themes",
  },
];

/**
 * TechStackSection 컴포넌트
 *
 * 사용된 기술 스택을 카드로 보여주는 섹션입니다.
 * 각 카드는 공식 문서로 연결되는 링크가 있어 학습에 도움이 됩니다.
 */
export function TechStackSection() {
  return (
    <section
      id="tech-stack"  // Header의 네비 링크가 이 id로 이동함
      className="bg-white py-24 dark:bg-neutral-950"
    >
      <div className="container mx-auto max-w-6xl px-4">

        {/* 섹션 헤더 */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            기술 스택
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            이 스타터킷을 구성하는 핵심 기술들입니다.
          </p>
        </div>

        {/* 기술 스택 카드 그리드 */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techStacks.map((tech) => (
            <Card
              key={tech.name}
              className="group transition-shadow hover:shadow-md"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  {/* 기술 이름 */}
                  <CardTitle className="text-base">{tech.name}</CardTitle>

                  {/* 버전 배지 */}
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {tech.badge}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                {/* 설명 */}
                <CardDescription className="text-sm leading-relaxed mb-4">
                  {tech.description}
                </CardDescription>

                {/* 공식 문서 링크 */}
                <Link
                  href={tech.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  공식 문서 보기
                  {/* ExternalLink 아이콘: 새 탭으로 열리는 링크임을 시각적으로 표시 */}
                  <ExternalLink className="size-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
