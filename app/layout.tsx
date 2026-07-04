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
  title: "Dennis Sabu",
  description: "Dennis Sabu is a Web & App Developer, UI/UX Designer, and Electronics & Computer Engineering student from Idukki, Kerala. Specializing in Next.js, React, Flutter, and Three.js. Available for freelance projects and collaboration.",
  keywords: [
    "Dennis Sabu",
    "Dennis Sabu Portfolio",
    "Portfolio Dennis Sabu",

    "Web Developer Kerala",
    "Web Developer Idukki",
    "Freelance Web Developer India",
    "Freelancer in Idukki",
    "Remote Web Developer India",

    "Frontend Developer",
    "Full Stack Developer",
    "Software Developer",

    "Next.js Developer",
    "React Developer Kerala",
    "Flutter Developer",
    "Three.js Developer",

    "UI UX Designer India",
    "Web Designer Kerala",
    "Modern Web Developer Portfolio",
    "App Developer Kerala",

    "Performance Optimized Websites",
    "Responsive Web Design",
    "Modern Web Applications"
  ],

  authors: [{ name: "Dennis Sabu", url: "https://dennissabu.pages.dev" }],
  creator: "Dennis Sabu",
  publisher: "Dennis Sabu",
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
  alternates: {
    canonical: "https://dennissabu.pages.dev",
  },
  openGraph: {
    title: "Dennis Sabu | Developer & Designer from Kerala",
    description: "Dennis Sabu - Web & App Developer, UI/UX Designer, and Electronics & Computer Engineering student from Idukki, Kerala. Building modern digital experiences with Next.js, React, and Three.js.",
    url: "https://dennissabu.pages.dev",
    siteName: "Dennis Sabu Portfolio",
    images: [
      {
        url: "/prof.png",
        width: 1200,
        height: 630,
        alt: "Dennis Sabu - Developer and Designer",
      },
    ],
    locale: "en_US",
    type: "profile",
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dennis Sabu | Developer & Designer",
    description: "Dennis Sabu - Web & App Developer, UI/UX Designer, and Artist from Idukki, Kerala.",
    images: ["/prof.png"],
    creator: "@dennis_sabu",
  },
  icons: {
    icon: [
      { url: '/images/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/images/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'apple-touch-icon-precomposed',
        url: '/images/apple-touch-icon.png',
      },
    ],
  },
};

import SmoothScroll from "@/components/providers/SmoothScroll";
import ConsoleGreeting from "@/components/common/ConsoleGreeting";
import PersonSchema from "@/components/seo/PersonSchema";
import DisableInspect from "@/components/common/DisableInspect";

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
        <meta name="geo.region" content="IN-KL" />
        <meta name="geo.placename" content="Idukki, Kerala" />
        <meta name="geo.position" content="9.9189;77.1025" />
        <meta name="ICBM" content="9.9189, 77.1025" />
        <PersonSchema />
      </head>
      <body className="font-sans bg-black text-white antialiased selection:bg-accent1 selection:text-black">
        <ConsoleGreeting />
        <DisableInspect />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
