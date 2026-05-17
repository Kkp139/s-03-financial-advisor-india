import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["400","500","600","700","800","900"], display: "swap" });

export const metadata: Metadata = {
  title: "WealthWise Financial Advisors | Mutual Funds, SIP & Wealth Management | Mumbai",
  description: "India's trusted SEBI-registered financial advisors. Expert guidance on mutual funds, SIP, portfolio management, tax planning, and retirement planning. Free first consultation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
