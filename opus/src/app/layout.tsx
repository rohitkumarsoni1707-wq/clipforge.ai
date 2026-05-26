import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";

/* ── Font Configuration ── */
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

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

/* ── SEO Metadata ── */
export const metadata: Metadata = {
  title: {
    default: "ClipForge AI — Transform Long Videos into Viral Short Clips",
    template: "%s | ClipForge AI",
  },
  description:
    "AI-powered video clipping platform that automatically converts long-form content into viral short clips for YouTube Shorts, TikTok, Instagram Reels, and Facebook Reels. Smart captions, face tracking, and one-click export.",
  keywords: [
    "AI video clipping",
    "short form content",
    "YouTube Shorts",
    "TikTok clips",
    "Instagram Reels",
    "video editing AI",
    "auto captions",
    "viral clips",
    "content repurposing",
    "Opus Clip alternative",
  ],
  authors: [{ name: "ClipForge AI" }],
  creator: "ClipForge AI",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ClipForge AI",
    title: "ClipForge AI — Transform Long Videos into Viral Short Clips",
    description:
      "AI-powered video clipping platform. Turn podcasts, interviews, and long videos into viral short clips automatically.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClipForge AI — AI Video Clipping Platform",
    description: "Transform long-form videos into viral short clips with AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0F",
};

/* ── Root Layout ── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "pk_test_ZXhwZXJ0LWdyaXp6bHktNDcuY2xlcmsuYWNjb3VudHMuZGV2JA"}
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "#7C3AED",
          colorBackground: "#12121A",
          colorInputBackground: "#1A1A2E",
          colorInputText: "#F8FAFC",
          borderRadius: "0.75rem",
        },
        elements: {
          card: "glass",
          formButtonPrimary:
            "bg-gradient-to-r from-primary to-primary-light hover:shadow-glow transition-all",
        },
      }}
    >
      <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${outfit.variable}`}>
        <body className="min-h-screen bg-background font-sans text-text-primary antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
