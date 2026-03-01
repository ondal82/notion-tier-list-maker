// Tailwind CSS v4 전용 PostCSS 설정
// autoprefixer는 @tailwindcss/postcss에 이미 내장되어 있어 별도 추가 불필요
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
