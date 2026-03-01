import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

// ESM 환경에서 __dirname 대체 방법
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// FlatCompat: 레거시 eslint 설정을 새 Flat Config 형식으로 변환해주는 도구
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

// Next.js 권장 ESLint 규칙 적용
const eslintConfig = [
  // 빌드 결과물, Next.js 자동 생성 파일, 의존성은 lint 검사에서 제외
  {
    ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
