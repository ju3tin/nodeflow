import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flow Builder",
  description: "A Node-RED style visual flow builder for Next.js frontends",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
