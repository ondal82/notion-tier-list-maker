import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

/**
 * Google 폰트 설정
 *
 * next/font/google은 폰트를 자동으로 최적화합니다:
 * - 빌드 시 폰트 파일을 다운로드해서 직접 서빙 (Google 서버 요청 없음 → 속도 향상)
 * - CSS variable로 등록해서 전역에서 사용 가능
 */
const geistSans = Geist({
  variable: "--font-geist-sans",  // CSS 변수 이름
  subsets: ["latin"],              // 사용할 문자 집합 (한국어는 latin + 별도 설정 필요)
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * 페이지 메타데이터 설정
 *
 * Next.js App Router에서는 metadata 객체를 export하면
 * 자동으로 <head> 태그 안의 <title>, <meta> 태그로 변환됩니다.
 */
export const metadata: Metadata = {
  title: {
    default: "Claude Next.js StarterKit",
    template: "%s | Claude Next.js StarterKit",
  },
  description:
    "Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui로 구축된 웹 개발 스타터킷",
  keywords: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "스타터킷"],
};

/**
 * RootLayout - 루트 레이아웃
 *
 * 모든 페이지에 공통으로 적용되는 최상위 레이아웃입니다.
 * app/layout.tsx는 Next.js App Router의 필수 파일입니다.
 *
 * ThemeProvider가 하는 일:
 * - attribute="class": 다크모드 적용 방식 (html 태그에 class="dark" 추가)
 * - defaultTheme="system": 처음에는 OS 설정을 따름
 * - enableSystem: 시스템 테마 감지 활성화
 * - disableTransitionOnChange: 테마 전환 시 CSS transition 일시 비활성화 (깜빡임 방지)
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: 필수!
    // next-themes가 서버/클라이언트 간 테마 불일치를 일으킬 수 있는데
    // 이 속성으로 해당 경고를 무시하도록 설정
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
