import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const monumentSans = localFont({
  src: "./fonts/monument-grotesk.woff2",
  weight: "400",
  variable: "--font-monument-grotesk",
  display: "swap",
});

const monumentMono = localFont({
  src: "./fonts/monument-grotesk-mono.woff2",
  weight: "400",
  variable: "--font-monument-mono",
  display: "swap",
});

export const viewport: Viewport = { themeColor: [
  { media: "(max-width: 760px), (pointer: coarse)", color: "#ffffff" },
  { media: "(min-width: 761px) and (pointer: fine)", color: "#0b0b0d" },
], viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL("https://rahulkotak.com"),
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
      className={`${monumentSans.variable} ${monumentMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          if (location.pathname === "/" && performance.getEntriesByType("navigation")[0]?.type === "reload") {
            const restoration = history.scrollRestoration;
            history.scrollRestoration = "manual";
            if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
            window.scrollTo(0, 0);
            window.addEventListener("pageshow", () => {
              requestAnimationFrame(() => {
                window.scrollTo({ top: 0, behavior: "instant" });
                requestAnimationFrame(() => { history.scrollRestoration = restoration; });
              });
            }, { once: true });
          }
        ` }} />
      </head>
      <body>
        {children}

      </body>
    </html>
  );
}
