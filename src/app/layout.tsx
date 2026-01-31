import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bot or Not? 🤖 | Can You Tell the Difference?",
  description: "Test your ability to distinguish between AI-generated and human-written content. Train your detection skills in this gamified challenge.",
  keywords: ["AI detection", "bot detection", "turing test", "AI vs human", "dead internet"],
  authors: [{ name: "Henry the Great" }],
  openGraph: {
    title: "Bot or Not? 🤖",
    description: "Can you tell the difference between AI and human content?",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bot or Not? 🤖",
    description: "Test your AI detection skills",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
