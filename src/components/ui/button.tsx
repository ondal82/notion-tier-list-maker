import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * buttonVariants: 버튼의 모양(variant)과 크기(size)를 정의
 *
 * cva() = "class variance authority" - 조건에 따라 다른 클래스를 적용해주는 도구
 * 마치 버튼 디자인 템플릿을 여러 개 만들어 놓고 골라 쓰는 것과 같습니다.
 */
const buttonVariants = cva(
  // 모든 버튼에 공통으로 적용되는 기본 스타일
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  {
    variants: {
      // 버튼 모양 변형
      variant: {
        default:
          "bg-neutral-900 text-white shadow-xs hover:bg-neutral-800 focus-visible:ring-neutral-900 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100 dark:focus-visible:ring-white",
        destructive:
          "bg-red-600 text-white shadow-xs hover:bg-red-700 focus-visible:ring-red-600",
        outline:
          "border border-neutral-200 bg-white shadow-xs hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-700 dark:bg-transparent dark:hover:bg-neutral-800 dark:hover:text-white",
        secondary:
          "bg-neutral-100 text-neutral-900 shadow-xs hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700",
        ghost:
          "hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white",
        link: "text-neutral-900 underline-offset-4 hover:underline dark:text-white",
      },
      // 버튼 크기 변형
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "size-9",
      },
    },
    // 기본값 설정 (아무것도 안 넣으면 이게 적용됨)
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

/**
 * ButtonProps: 버튼 컴포넌트가 받을 수 있는 모든 속성(props) 타입
 *
 * - asChild: true로 설정하면 <button> 대신 자식 요소에 스타일만 적용
 *   예) <Button asChild><Link href="/about">...</Link></Button>
 *   → <a> 태그에 버튼 스타일이 적용됨 (SEO에 유리)
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Button 컴포넌트
 *
 * 사용 예시:
 *   <Button>기본 버튼</Button>
 *   <Button variant="outline" size="lg">큰 외곽선 버튼</Button>
 *   <Button variant="ghost" size="icon"><SearchIcon /></Button>
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    // asChild가 true면 Slot(자식 요소), false면 일반 button 태그 사용
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
