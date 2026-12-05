
import type { Metadata } from "next";
import "./globals.css";
import BackToHome from "../components/BackToHome";

const siteUrl = "https://shaurya-visuals.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "SHAURYA VISUALS | Professional Video Editing Services in India",
    template: "%s | SHAURYA VISUALS",
  },

  description:
    "SHAURYA VISUALS is a creative video editing studio offering professional Instagram Reels, YouTube videos, wedding films, promotional videos, business branding and custom video editing services in India.",

  applicationName: "SHAURYA VISUALS",

  keywords: [
    "SHAURYA VISUALS",
    "Professional Video Editing Services India",
    "Video Editing Studio India",
    "Instagram Reels Editing",
    "YouTube Video Editor",
    "Short Video Editing",
    "Wedding Film Editing",
    "Promotional Video Editing",
    "Business Branding Videos",
    "Creative Video Editing",
    "Social Media Video Editing",
    "Video Editing Services",
  ],

  authors: [{ name: "SHAURYA VISUALS" }],
  creator: "SHAURYA VISUALS",
  publisher: "SHAURYA VISUALS",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SHAURYA VISUALS",
    title:
      "SHAURYA VISUALS | Professional Video Editing Studio",
    description:
      "Transform your ideas into engaging videos. Explore professional Reels, YouTube, Wedding, Promotional and Business Video Editing Services.",
    locale: "en_IN",
    images: [
      {
        url: "/shaurya-visuals-banner.png",
        width: 1200,
        height: 630,
        alt: "SHAURYA VISUALS - Professional Creative Video Editing Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SHAURYA VISUALS | Professional Video Editing",
    description:
      "Professional Reels, YouTube, Wedding, Promotional and Creative Video Editing Services in India.",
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
