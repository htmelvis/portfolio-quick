import "./globals.css";
import { Geist } from "next/font/google";
import type { Metadata } from "next";

const geistSans = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "htmelvis web design",
  description:
    "Web developer, frontend engineer and growth engineer making your sites fast and optimized for growth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={geistSans.className}>{children}</body>
    </html>
  );
}
