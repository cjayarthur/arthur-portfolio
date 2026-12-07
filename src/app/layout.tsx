import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arthur Osemeka — Frontend Developer & Software Engineering Student",
  description:
    "Personal portfolio of Arthur Osemeka, a 3rd-year Software Engineering student at Nile University of Nigeria and Frontend Developer in Abuja building fast, responsive web applications.",
  keywords: [
    "Arthur Osemeka",
    "Frontend Developer",
    "Software Engineering",
    "Nile University of Nigeria",
    "Abuja",
    "Next.js",
    "React",
    "TypeScript",
    "SIWES 2027",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0F172A] font-sans text-slate-100 antialiased selection:bg-[#38BDF8]/25 selection:text-[#38BDF8]">
        {children}
      </body>
    </html>
  );
}
