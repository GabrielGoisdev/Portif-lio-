import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CursorGlow } from "@/components/ui/cursor-glow";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Portfólio | Fullstack Developer",
  description: "Fullstack Developer & Software Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans`}>
        <div className="bg-atmosphere" aria-hidden="true">
          <div className="circuit-pattern" />
          <div className="ambient-glow ambient-glow-1" />
          <div className="ambient-glow ambient-glow-2" />
        </div>
        <CursorGlow />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
