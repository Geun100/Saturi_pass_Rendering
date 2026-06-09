import type { Metadata } from "next";
import { Nanum_Gothic, Black_Han_Sans } from "next/font/google";
import "./globals.css";

const nanumGothic = Nanum_Gothic({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const blackHanSans = Black_Han_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "사투리패스 — 전국 사투리 AI 캐릭터와 대화하기",
  description: "전국의 개성 있는 사투리 AI 캐릭터들과 대화하며 지역의 성격과 문화를 경험하는 AI 캐릭터 플랫폼",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${nanumGothic.variable} ${blackHanSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
