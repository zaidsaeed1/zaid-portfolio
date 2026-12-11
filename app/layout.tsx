import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "Zaid Saeed | Software Engineer",
  description:
    "Portfolio of Zaid Saeed, Software Engineer specializing in Flutter, Android, Kotlin, Jetpack Compose, backend development and AI/ML.",
  keywords: [
    "Zaid Saeed",
    "Software Engineer",
    "Flutter Developer",
    "Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "AI/ML",
    "Mobile Application Developer",
  ],
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
