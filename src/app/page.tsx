import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { TechStackSection } from "@/components/sections/TechStackSection";

/**
 * 메인 랜딩 페이지 (Home)
 *
 * Next.js App Router에서 app/page.tsx는 "/" 경로(루트)에 해당하는 페이지입니다.
 *
 * 페이지 구조:
 * ┌─────────────────────┐
 * │ Header (sticky)     │  ← 항상 상단에 고정
 * ├─────────────────────┤
 * │ HeroSection         │  ← 메인 배너 (제목, CTA 버튼)
 * ├─────────────────────┤
 * │ FeaturesSection     │  ← 6개 기능 카드 그리드
 * ├─────────────────────┤
 * │ TechStackSection    │  ← 기술 스택 카드 그리드
 * ├─────────────────────┤
 * │ Footer              │  ← 저작권, 링크
 * └─────────────────────┘
 *
 * Server Component (기본값):
 * "use client" 지시문이 없으므로 이 파일은 서버에서 렌더링됩니다.
 * → SEO에 유리하고 초기 로딩 속도가 빠릅니다.
 */
export default function Home() {
  return (
    // min-h-screen: 최소 높이를 화면 전체로 설정 (내용이 적어도 Footer가 아래에 위치)
    // flex flex-col: 자식 요소를 세로로 쌓아서 배치
    <div className="min-h-screen flex flex-col">
      {/* 상단 헤더 (sticky - 스크롤해도 고정) */}
      <Header />

      {/* 메인 콘텐츠 영역 */}
      {/* flex-1: 남은 공간을 모두 차지해서 Footer를 항상 하단에 밀어냄 */}
      <main className="flex-1">
        {/* 섹션 1: 히어로 - 대표 메시지와 CTA 버튼 */}
        <HeroSection />

        {/* 섹션 2: 주요 기능 소개 */}
        <FeaturesSection />

        {/* 섹션 3: 기술 스택 소개 */}
        <TechStackSection />
      </main>

      {/* 하단 푸터 */}
      <Footer />
    </div>
  );
}
