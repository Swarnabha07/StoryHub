import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import AppProviders from "@/providers/AppProviders";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "StoryHub";

const siteDescription =
  "StoryHub is a platform where storytellers and readers come together to share, discover, and celebrate stories.";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL || "http://localhost:3000"),

  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },

  description: siteDescription,

  applicationName: siteName,

  authors: [
    {
      name: "StoryHub",
    },
  ],

  creator: "StoryHub",
  publisher: "StoryHub",

  keywords: [
    "StoryHub",
    "stories",
    "storytelling",
    "creative writing",
    "read stories",
    "write stories",
    "writing community",
  ],

  icons: {
    icon: "/icon.svg",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title: siteName,
    description: siteDescription,
  },

  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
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

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#FFFDF9]`}
      >
        <Script
          src="https://cdn.lordicon.com/lordicon.js"
          strategy="afterInteractive"
        />

        <AppProviders session={session}>{children}</AppProviders>
      </body>
    </html>
  );
}
