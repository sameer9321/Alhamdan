import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Hamdan Enterprises",
  description:
    "Premium black and white business website built with Next.js and Tailwind CSS.",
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