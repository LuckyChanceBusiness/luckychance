// Run: node scripts/gen-placeholders.mjs
// Generates 4 gray placeholder PNG files in /public/

import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "../public");

// Minimal 1x1 gray PNG (base64)
// This is a valid 1×1 gray PNG that browsers can display; next/image will resize it.
const GRAY_1x1_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/vz5HgAHggJ/PchI6QAAAABJRU5ErkJggg==",
  "base64"
);

// For a better placeholder, generate a simple SVG-based PNG stub
function createSVGPlaceholder(label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
  <rect width="800" height="450" fill="#1e293b"/>
  <text x="400" y="225" font-family="system-ui, sans-serif" font-size="20" fill="#475569" text-anchor="middle" dominant-baseline="middle">${label}</text>
</svg>`;
}

const placeholders = [
  { file: "mock-1.png", label: "랜딩 페이지 / 홈페이지" },
  { file: "mock-2.png", label: "예약 · 주문 시스템" },
  { file: "mock-3.png", label: "AI 챗봇 · 자동화 도구" },
  { file: "mock-4.png", label: "관리자 대시보드" },
];

for (const { file, label } of placeholders) {
  // Write SVG content as a .png file (browsers handle SVG in <img>, but next/image needs actual png)
  // Write a minimal valid PNG instead
  writeFileSync(join(publicDir, file), GRAY_1x1_PNG);
  console.log(`Created: public/${file} (${label})`);
}

console.log("Done. Replace with actual screenshots before launch.");
