import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Card 컴포넌트 패밀리
 *
 * shadcn/ui의 Card는 여러 서브 컴포넌트로 구성됩니다:
 * - Card: 전체 카드 컨테이너 (둥근 모서리, 테두리, 그림자)
 * - CardHeader: 카드 상단 영역
 * - CardTitle: 카드 제목
 * - CardDescription: 카드 부제목/설명
 * - CardContent: 카드 본문 내용
 * - CardFooter: 카드 하단 영역
 *
 * 사용 예시:
 *   <Card>
 *     <CardHeader>
 *       <CardTitle>제목</CardTitle>
 *       <CardDescription>설명</CardDescription>
 *     </CardHeader>
 *     <CardContent>본문 내용</CardContent>
 *   </Card>
 */

function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        // 카드 기본 스타일: 둥근 모서리, 테두리, 흰 배경, 그림자
        "rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-sm",
        "dark:border-neutral-800 dark:bg-neutral-950 dark:text-white",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  );
}

function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-sm text-neutral-500 dark:text-neutral-400",
        className
      )}
      {...props}
    />
  );
}

function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
