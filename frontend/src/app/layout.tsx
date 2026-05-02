import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClipForge — AI Video Clipper",
  description: "Transform long videos into viral short clips with AI-powered captions, hooks, and thumbnails. Free and open source.",
  keywords: ["video clipper", "AI clips", "TikTok", "YouTube Shorts", "Instagram Reels", "viral clips"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="mesh-bg" />
        <nav className="glass-strong" style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
            }}>
              ⚡
            </div>
            <span style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: '-0.5px',
              fontFamily: "'Space Grotesk', sans-serif",
            }}>
              <span className="gradient-text">Clip</span>
              <span style={{ color: 'var(--text-primary)' }}>Forge</span>
            </span>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <a href="/dashboard" className="btn btn-ghost btn-sm">Dashboard</a>
            <a href="/history" className="btn btn-ghost btn-sm">History</a>
            <a href="/" className="btn btn-primary btn-sm">+ New Clip</a>
          </div>
        </nav>
        <main style={{ minHeight: 'calc(100vh - 64px)' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
