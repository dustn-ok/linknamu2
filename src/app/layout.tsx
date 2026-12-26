import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "책 쓰는 사서 연수 | 링크나무",
  description: "책 쓰는 사서 연수의 링크 모음",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col break-keep">{children}</body>
    </html>
  );
}
