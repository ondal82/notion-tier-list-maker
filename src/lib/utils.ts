import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() - 클래스 이름을 합치는 유틸리티 함수
 *
 * 두 라이브러리를 조합해서 사용합니다:
 * - clsx: 조건부로 클래스를 추가/제거할 수 있게 해줌
 *   예) cn(isActive && "text-blue-500") → isActive가 true일 때만 클래스 적용
 * - tailwind-merge: 충돌하는 Tailwind 클래스를 자동으로 해결
 *   예) cn("p-4", "p-8") → "p-8" (나중 것이 이김)
 *
 * 사용 예시:
 *   cn("text-base", isLarge && "text-lg", className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
