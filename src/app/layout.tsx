import type { Metadata } from "next";
import { Inter, Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sairamen.com'),
  title: "Saicharan Ramineni | AI & High-Performance Systems",
  description: "Personal portfolio for Saicharan Ramineni (Sai), a computer science researcher specializing in AI, Machine Learning Systems, and High-Performance Infrastructure.",
  keywords: ["Saicharan Ramineni", "Sai Ramineni", "AI Research", "Machine Learning Systems", "Computer Science", "High-Performance Computing", "Distributed Systems"],
  authors: [{ name: "Saicharan Ramineni" }],
  openGraph: {
    title: "Saicharan Ramineni | AI & High-Performance Systems",
    description: "Personal portfolio for Saicharan Ramineni, specializing in ML Systems and Infrastructure.",
    url: "https://sairamen.com", // Adjust if actual URL is different
    siteName: "Saicharan Ramineni Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saicharan Ramineni | AI Research",
    description: "ML Systems and High-Performance Infrastructure.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

import { ClientLayout } from "@/components/layout/ClientLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} ${geistMono.variable} antialiased`}
      >
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
