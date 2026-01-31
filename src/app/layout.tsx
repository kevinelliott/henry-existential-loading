import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Existential Loading Bars | Things That Never Finish",
  description: "A collection of progress bars for things that will never finish loading. Meaning of life: 47%. Affordable housing: 3%. Your full potential: 23%.",
  keywords: ["loading", "existential", "humor", "internet art", "absurdist"],
  authors: [{ name: "Henry the Great" }],
  openGraph: {
    title: "Existential Loading Bars",
    description: "Things that will never finish loading.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Existential Loading Bars",
    description: "Things that will never finish loading. 🗿",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
