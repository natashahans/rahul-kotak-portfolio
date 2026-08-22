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

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rahul Kotak",
  url: "https://rahul-kotak.vercel.app",
  image: "https://rahul-kotak.vercel.app/images/rahul-kotak-portrait.jpg",
  jobTitle: "Visual Art Director & Senior AI Filmmaker",
  email: "mailto:RKotak99@gmail.com",
  sameAs: [
    "https://www.instagram.com/rahulkotak.co/",
    "https://www.linkedin.com/in/rahul-kotak-398395331/",
  ],
  homeLocation: {
    "@type": "Place",
    name: "Dubai, United Arab Emirates",
  },
  knowsAbout: [
    "Product commercials",
    "Brand films",
    "CGI advertising",
    "3D animation",
    "AI filmmaking",
    "Visual art direction",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://rahul-kotak.vercel.app"),
  title: {
    default: "Rahul Kotak — Visual Art Director & Senior AI Filmmaker",
    template: "%s — Rahul Kotak",
  },
  description:
    "Dubai-based Visual Art Director and Senior AI Filmmaker creating cinematic product commercials, brand films and CGI campaigns for international brands.",
  keywords: [
    "Rahul Kotak",
    "AI filmmaker Dubai",
    "visual art director",
    "product commercials",
    "CGI advertising",
    "3D animation",
    "brand films",
    "commercial filmmaker",
  ],
  authors: [{ name: "Rahul Kotak" }],
  creator: "Rahul Kotak",
  publisher: "Rahul Kotak",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Rahul Kotak",
    title: "Rahul Kotak — Visual Art Director & Senior AI Filmmaker",
    description:
      "Cinematic product commercials, brand films and CGI campaigns created in Dubai for brands worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Kotak — Visual Art Director & Senior AI Filmmaker",
    description:
      "Cinematic product commercials, brand films and CGI campaigns created in Dubai for brands worldwide.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  category: "Creative Services",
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
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
