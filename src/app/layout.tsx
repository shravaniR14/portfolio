import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shravani Rudrawar | AI/ML Engineer & Data Scientist",
  description:
    "Portfolio of Shravani Rudrawar — AI/ML Engineer and Data Scientist building end-to-end intelligent systems across computer vision, LLMs, and containerised deployment.",
  openGraph: {
    title: "Shravani Rudrawar | AI/ML Engineer & Data Scientist",
    description:
      "AI/ML Engineer and Data Scientist building end-to-end intelligent systems across computer vision, LLMs, and containerised deployment.",
    type: "website",
    siteName: "Shravani Rudrawar Portfolio",
    images: [
      {
        url: "/images/portrait.png",
        width: 360,
        height: 420,
        alt: "Shravani Rudrawar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shravani Rudrawar | AI/ML Engineer & Data Scientist",
    description:
      "AI/ML Engineer and Data Scientist building end-to-end intelligent systems across computer vision, LLMs, and containerised deployment.",
    images: ["/images/portrait.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#0b0f0e] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
