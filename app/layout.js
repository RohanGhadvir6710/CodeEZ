import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CodeEZ — Learning with Fun",
  description:
    "CodeEZ is a coding simulation platform for exploring algorithms interactively.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="shortcut icon"
          href="/images/favicon01.png"
          type="image/x-icon"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <SessionWrapper>
          {/* Navbar stays on top */}
          <Navbar />

          {/* Gradient background */}
          <div className="fixed inset-0 -z-10 h-full w-full bg-black" />

          {/*  Add top padding = navbar height */}
          <main className="grow relative z-10 pt-20 px-4 sm:px-8 md:px-12">
            {children}
          </main>

          {/*  Footer stays visible */}
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
