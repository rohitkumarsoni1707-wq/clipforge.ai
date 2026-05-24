import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Editor — ClipForge AI",
};

export default function EditorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
