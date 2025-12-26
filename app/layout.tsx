import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dennissabu.pages.dev"),
  title: "Dennis Sabu | Creative Developer & Designer",
  description: "Web & App Developer, UI/UX Designer, and Artist from Idukki, Kerala. Crafting immersive digital experiences.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "L-eXgFA-kxraFaMs_WZDpkZmuBm0kHa5EHqbYmbsN58",
  },
  openGraph: {
    title: "Dennis Sabu | Creative Developer & Designer",
    description: "Web & App Developer, UI/UX Designer, and Artist from Idukki, Kerala.",
    url: "https://dennissabu.pages.dev",
    siteName: "Dennis Sabu Portfolio",
    images: [
      {
        url: "/prof.png",
        width: 1200,
        height: 630,
        alt: "Dennis Sabu Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dennis Sabu | Creative Developer & Designer",
    description: "Web & App Developer, UI/UX Designer, and Artist from Idukki, Kerala.",
    images: ["/prof.png"],
  },
};

import SmoothScroll from "@/components/providers/SmoothScroll";
import ConsoleGreeting from "@/components/common/ConsoleGreeting";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta name="author" content="Dennis Sabu" />
        <meta name="theme-color" content="#000000" />
        <link rel="canonical" href="https://dennissabu.pages.dev" />
      </head>
      <body className="font-sans bg-black text-white antialiased selection:bg-accent1 selection:text-black">
        <ConsoleGreeting />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
