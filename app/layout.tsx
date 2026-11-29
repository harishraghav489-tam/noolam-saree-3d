import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aadai Alankara · The Wardrobe Edit",
  description:
    "Discover Kolam kurtis, cotton sarees and occasion wear in the Aadai Alankara wardrobe edit.",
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
