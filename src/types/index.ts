// ==========================================
// 공통 TypeScript 타입 정의
// ==========================================

/**
 * 네비게이션 메뉴 아이템 타입
 * - href: 링크 주소
 * - label: 화면에 보이는 텍스트
 * - external: 새 탭으로 열지 여부 (기본값: false)
 */
export interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

/**
 * 기능 소개 카드 타입
 * - title: 기능 이름
 * - description: 기능 설명
 * - icon: lucide-react 아이콘 컴포넌트
 */
export interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * 기술 스택 카드 타입
 * - name: 기술 이름 (예: "Next.js 15")
 * - description: 짧은 설명
 * - badge: 배지에 표시할 텍스트 (예: "v15", "v4")
 * - href: 공식 문서 링크
 */
export interface TechStack {
  name: string;
  description: string;
  badge: string;
  href: string;
}
