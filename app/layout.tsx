import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "유한서 | Personal Portfolio",
  description: "웹 개발과 정보보안 학습 기록, 프로젝트, 인터랙티브 기능을 정리한 유한서의 개인 포트폴리오",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
