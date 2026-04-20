import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, perfected.",
  description: "Experience the flagship wireless noise cancelling headphones from Sony. Engineered for focus, crafted for comfort.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-[#050505] text-white flex flex-col no-scrollbar selection:bg-[#7b61ff] selection:text-white">
        <Navbar />
        <main className="flex-grow flex flex-col relative">{children}</main>
      </body>
    </html>
  );
}
