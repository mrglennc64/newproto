import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Artist Digital Handshake",
  description: "Studio collaboration → split sheets · VerseIQ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
