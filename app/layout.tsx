import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Waking Up as a Millionaire - POV",
  description: "Experience waking up as a millionaire in first-person perspective",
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
