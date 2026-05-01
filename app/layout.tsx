import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "100 900",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI 기반 웹 서비스 개발 | 빠르고 합리적인 외주 개발",
  description:
    "Claude Code 등 최신 AI 도구를 활용해 1-2주 납기, 합리적인 단가로 웹 서비스를 제작합니다. 랜딩 페이지부터 AI 챗봇, 관리자 대시보드까지.",
  keywords: ["외주 개발", "웹 개발", "AI 개발", "숨고", "랜딩 페이지", "바이브코딩"],
  openGraph: {
    title: "AI 기반 웹 서비스 개발",
    description: "1-2주 납기, 합리적인 단가로 아이디어를 서비스로.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${inter.variable} dark`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
