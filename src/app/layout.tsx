import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Panchal's Farsan | Premium Indian Snacks & Farsan",
    template: "%s | Panchal's Farsan"
  },
  description: "Experience authentic Gujarati farsan crafted with three generations of heritage. Premium quality snacks made with traditional recipes and finest ingredients since 1952.",
  keywords: ["Indian snacks", "Gujarati farsan", "traditional snacks", "premium farsan", "authentic Indian food"],
  authors: [{ name: "Panchal's Farsan" }],
  creator: "Panchal's Farsan",
  publisher: "Panchal's Farsan",
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "Panchal's Farsan | Premium Indian Snacks & Farsan",
    description: "Three generations of culinary excellence delivering authentic Gujarati farsan with premium ingredients and time-honored recipes.",
    url: "https://panchalsfarsan.com",
    siteName: "Panchal's Farsan",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Panchal's Farsan - Premium Indian Snacks"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panchal's Farsan | Premium Indian Snacks & Farsan",
    description: "Three generations of culinary excellence delivering authentic Gujarati farsan with premium ingredients and time-honored recipes.",
    images: ["/images/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://panchalsfarsan.com",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
