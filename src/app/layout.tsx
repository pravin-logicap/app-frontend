import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MegaMenu from "@/components/MegaMenu";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Recruitment Portal",
  description: "Data-driven recruitment portal",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      </head>
      <body className={inter.variable} style={{ fontFamily: 'var(--font-inter), system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"' }}>
        <Navbar />
        <MegaMenu />
        <main>{children}</main>
      </body>
    </html>
  );
}
