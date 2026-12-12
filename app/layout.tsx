import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Why did the design change?",
  description:
    "An editorial project about the objects, interfaces, and systems that quietly re-shape everyday life.",
};

const themeScript = `(() => { try { const saved = localStorage.getItem("design-change-theme"); const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; if (dark) document.documentElement.classList.add("dark"); } catch (_) {} })()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
