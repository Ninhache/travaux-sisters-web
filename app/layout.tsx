import { SessionContextProvider } from "@/context/session-context";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { HtmlElement } from "@/components/base/html-element";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Travaux Sisters !",
  description: "Travaux Sisters WIP!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <HtmlElement>
      <SessionContextProvider>{children}</SessionContextProvider>
    </HtmlElement>
  );
}
