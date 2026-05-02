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

const jetbrainsMono = Inter({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI 기반 웹 서비스 개발 | 빠르고 합리적인 외주 개발",
  description:
    "1-2주 납기, 합리적인 단가로 아이디어부터 배포까지. 랜딩 페이지, 예약 시스템, AI 챗봇, 관리자 대시보드 전문.",
  keywords: ["외주 개발", "웹 개발", "AI 개발", "숨고", "랜딩 페이지", "바이브코딩"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
