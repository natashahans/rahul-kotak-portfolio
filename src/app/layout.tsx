import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const monumentGrotesk = localFont({
  src: [
    {
      path: "./fonts/monument-grotesk.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/monument-grotesk.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-monument",
  display: "swap",
});

const monumentMono = localFont({
  src: "./fonts/monument-grotesk-mono.woff2",
  variable: "--font-monument-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahul Kotak",
  description: "Visual artist and creative director.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${monumentGrotesk.variable} ${monumentMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}