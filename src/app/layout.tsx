import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "ScriptGo | Premium AI Scriptwriting Engine",
  description: "Advanced AI-powered scriptwriting for modern content creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${inter.variable} antialiased font-sans bg-prussian`}
        suppressHydrationWarning
      >
        <div className="fixed inset-0 bg-grid pointer-events-none z-0 opacity-20" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
