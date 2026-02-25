import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Kim Junho | Frontend Developer",
  description:
    "풀스택 프론트엔드 개발자 김준호의 포트폴리오입니다. React, Next.js, TypeScript 전문.",
  keywords: ["Frontend Developer", "React", "Next.js", "TypeScript", "포트폴리오"],
  openGraph: {
    title: "Kim Junho | Frontend Developer",
    description: "풀스택 프론트엔드 개발자 김준호의 포트폴리오",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
