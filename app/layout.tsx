import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Why did the design change?",
  description:
    "An editorial project about the objects, interfaces, and systems that quietly re-shape everyday life.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
