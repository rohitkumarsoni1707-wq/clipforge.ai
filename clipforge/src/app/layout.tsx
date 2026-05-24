import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0a0f",
};

export const metadata: Metadata = {
  title: "ClipForge AI — Turn Long Videos Into Viral Clips Instantly",
  description:
    "AI-powered video clipping platform. Automatically detect viral moments, add captions, edit professionally, and export for TikTok, Instagram Reels, and YouTube Shorts.",
  keywords: "AI video clipping, viral clips, auto captions, video editor, TikTok clips, Instagram Reels, YouTube Shorts",
  openGraph: {
    title: "ClipForge AI — Viral Clip Generator",
    description: "Turn any long video into viral short-form content with AI.",
    type: "website",
    siteName: "ClipForge AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClipForge AI",
    description: "Turn long videos into viral clips with AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable}`}
    >
      <body className="font-sans antialiased bg-[#0a0a0f] text-white min-h-screen">
        {children}
        <Toaster
          theme="dark"
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(15,15,30,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#f8f8ff",
            },
          }}
        />
      </body>
    </html>
  );
}
