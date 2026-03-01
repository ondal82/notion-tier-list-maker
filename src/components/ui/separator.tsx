"use client";

import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "@/lib/utils";

/**
 * Separator(구분선) 컴포넌트
 *
 * 섹션을 나누는 얇은 선입니다.
 * Radix UI의 Separator를 래핑해서 접근성(aria 속성)을 자동으로 처리해줍니다.
 *
 * - orientation: "horizontal"(가로선) 또는 "vertical"(세로선)
 * - decorative: true면 장식용(스크린리더가 무시), false면 의미있는 구분
 *
 * 사용 예시:
 *   <Separator />                        (가로 구분선)
 *   <Separator orientation="vertical" /> (세로 구분선)
 */
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-neutral-200 dark:bg-neutral-800",
        // 방향에 따라 크기가 달라짐
        // 가로선: 얇은 높이(1px), 전체 너비
        // 세로선: 전체 높이, 얇은 너비(1px)
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className
      )}
      {...props}
    />
  );
}

export { Separator };
