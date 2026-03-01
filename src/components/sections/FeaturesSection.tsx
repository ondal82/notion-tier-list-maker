import {
  Zap,
  Shield,
  Palette,
  Code2,
  Moon,
  Package,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Feature } from "@/types";

/**
 * 6개 주요 기능 데이터 정의
 *
 * 이 배열을 수정하면 카드 목록이 자동으로 변경됩니다.
 * 새 기능을 추가하려면 배열에 객체를 하나 더 추가하면 됩니다.
 */
const features: Feature[] = [
  {
    title: "Next.js 15",
    description:
      "App Router, Server Components, Turbopack이 기본 적용된 최신 Next.js로 빠른 개발 환경을 제공합니다.",
    icon: Zap,
  },
  {
    title: "TypeScript",
    description:
      "Strict 모드의 TypeScript로 타입 안전성을 보장합니다. 코드 작성 중 오류를 미리 발견할 수 있습니다.",
    icon: Shield,
  },
  {
    title: "Tailwind CSS v4",
    description:
      "설정 파일 없이 CSS 파일만으로 동작하는 최신 Tailwind CSS v4를 사용합니다. autoprefixer가 내장되어 있습니다.",
    icon: Palette,
  },
  {
    title: "shadcn/ui",
    description:
      "복사/붙여넣기 방식의 아름다운 UI 컴포넌트. Button, Card, Badge 등이 이미 포함되어 있습니다.",
    icon: Code2,
  },
  {
    title: "다크 모드",
    description:
      "next-themes로 시스템 설정을 자동 감지하며, 헤더의 버튼으로 언제든 라이트/다크 모드를 전환할 수 있습니다.",
    icon: Moon,
  },
  {
    title: "모던 아이콘",
    description:
      "lucide-react로 500개 이상의 일관된 디자인의 아이콘을 사용할 수 있습니다. Tree-shaking으로 번들 크기도 최적화됩니다.",
    icon: Package,
  },
];

/**
 * FeaturesSection 컴포넌트
 *
 * 6개의 기능을 카드 그리드로 보여주는 섹션입니다.
 * 그리드는 반응형으로:
 * - 모바일: 1열
 * - 태블릿(sm): 2열
 * - 데스크탑(lg): 3열
 */
export function FeaturesSection() {
  return (
    <section
      id="features"  // Header의 네비 링크가 이 id로 이동함
      className="bg-neutral-50 py-24 dark:bg-neutral-900"
    >
      <div className="container mx-auto max-w-6xl px-4">

        {/* 섹션 헤더 */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            포함된 기능
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            웹 개발에 필요한 핵심 기능들이 이미 설정되어 있습니다.
          </p>
        </div>

        {/* 기능 카드 그리드 */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            // 아이콘 컴포넌트를 변수에 저장 (JSX에서 대문자로 시작해야 컴포넌트로 인식됨)
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  {/* 아이콘 컨테이너 */}
                  <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                    <Icon className="size-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}
