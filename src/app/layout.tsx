import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bibechana | Portfolio",
  description: "Computer science student & Full-stack builder. I build modern, useful web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-200 selection:text-indigo-900 flex flex-col">
        {children}
      </body>
    </html>
  );
}
