"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * ThemeToggle 컴포넌트
 *
 * 다크 모드와 라이트 모드를 전환하는 버튼입니다.
 * - 현재 테마가 "dark"이면 Sun(해) 아이콘 표시 → 클릭하면 라이트 모드로 전환
 * - 현재 테마가 "light"이면 Moon(달) 아이콘 표시 → 클릭하면 다크 모드로 전환
 *
 * "use client" 지시문이 필요한 이유:
 * useTheme() 훅은 브라우저에서만 동작하므로 서버 컴포넌트에서는 사용 불가
 */
export function ThemeToggle() {
  // useTheme(): next-themes 라이브러리에서 테마 정보와 변경 함수를 가져옴
  const { theme, setTheme } = useTheme();

  // 현재 테마에 따라 반대 테마로 전환
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      variant="ghost"  // 배경 없는 ghost 스타일
      size="icon"      // 아이콘 전용 정사각형 크기
      onClick={toggleTheme}
      aria-label="테마 전환"  // 스크린리더를 위한 설명
    >
      {/* Sun 아이콘: 라이트 모드일 때 보임 */}
      <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      {/* Moon 아이콘: 다크 모드일 때 보임 (absolute로 같은 위치에 겹쳐서 배치) */}
      <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
