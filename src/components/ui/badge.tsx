import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Badge(배지) 컴포넌트
 *
 * 태그, 상태 표시, 카운터 등에 사용하는 작은 라벨입니다.
 * 예) "New", "v15", "Beta", "인기" 같은 표시에 활용
 */
const badgeVariants = cva(
  // 모든 배지에 공통 적용되는 기본 스타일
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        // 기본: 진한 배경
        default:
          "border-transparent bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
        // 보조: 연한 배경
        secondary:
          "border-transparent bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white",
        // 강조: 빨간 배경 (위험/경고)
        destructive:
          "border-transparent bg-red-600 text-white",
        // 외곽선만: 투명 배경에 테두리만
        outline:
          "text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * Badge 컴포넌트
 *
 * 사용 예시:
 *   <Badge>New</Badge>
 *   <Badge variant="secondary">v4</Badge>
 *   <Badge variant="outline">Beta</Badge>
 */
function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
