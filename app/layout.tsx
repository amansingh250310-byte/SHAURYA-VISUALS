
import type { Metadata } from "next";
import "./globals.css";
import BackToHome from "../components/BackToHome";

const siteUrl = "https://shaurya-visuals.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "SHAURYA VISUALS | Professional Video Editing Studio",
    template: "%s | SHAURYA VISUALS",
  },

  description:
    "SHAURYA VISUALS offers professional Reels & Shorts Editing, YouTube Video Editing, Wedding Films, Promotional Videos, Business Branding and Creative Video Editing services.",

  applicationName: "SHAURYA VISUALS",

  keywords: [
    "SHAURYA VISUALS",
    "Video Editing Studio",
    "Professional Video Editing",
    "Reels Editing",
    "Instagram Reels Editor",
    "YouTube Video Editing",
    "Wedding Video Editing",
    "Promotional Video Editing",
    "Business Branding Videos",
    "Creative Video Editing",
    "Video Editor India",
  ],

  authors: [{ name: "SHAURYA VISUALS" }],
  creator: "SHAURYA VISUALS",
  publisher: "SHAURYA VISUALS",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SHAURYA VISUALS",
    title: "SHAURYA VISUALS | Professional Video Editing Studio",
    description:
      "Creative Video Editing Services – Reels, YouTube Videos, Wedding Films, Promotional Videos and more.",
    locale: "en_IN",
    images: [
      {
        url: "/shaurya-visuals-banner.png",
        width: 1200,
        height: 630,
        alt: "SHAURYA VISUALS Creative Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SHAURYA VISUALS | Creative Studio",
    description:
      "Professional Reels, YouTube, Wedding and Promotional Video Editing Services.",
    images: ["/shaurya-visuals-banner.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "creative services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <BackToHome />
      </body>
    </html>
  );
}
