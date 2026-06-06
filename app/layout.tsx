import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luckychance.vercel.app"),
  title: "LuckyChance | ex-TOSS 출신 개발자의 빠른 웹 외주",
  description:
    "전 TOSS 개발자가 직접 만드는 1~2주 납기 웹 서비스. 회계·정산·백엔드 8년 경력 기반의 안정성과, AI·바이브코딩 기반의 속도. 랜딩 페이지·예약 시스템·AI 챗봇·관리자 대시보드 전문.",
  keywords: [
    "LuckyChance",
    "럭키찬스",
    "외주 개발",
    "웹 개발",
    "TOSS 출신 개발자",
    "AI 개발",
    "바이브코딩",
    "랜딩 페이지",
    "관리자 대시보드",
    "정산 시스템",
  ],
  openGraph: {
    title: "LuckyChance | ex-TOSS 개발자의 빠른 웹 외주",
    description:
      "회계·정산·백엔드 8년 경력. 1~2주 납기, 합리적인 단가로 아이디어부터 배포까지.",
    url: "https://luckychance.vercel.app",
    siteName: "LuckyChance",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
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
