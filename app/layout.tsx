import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";
import { Skeleton } from "@/components/ui/skeleton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ishaq Zinelabidine - Frontend  Developer",
  description:
    "Professional portfolio of Ishaq Zinelabidine, Frontend Developer specializing in React, Next.js, and modern web technologies.",
  icons: {
    icon: "/favicon.ico", // or "/favicon.png"
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body className={`font-sans ${inter.variable} antialiased`}>
        <Suspense
          fallback={
            <div>
              Loading...
              <Skeleton />
            </div>
          }
        >
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
