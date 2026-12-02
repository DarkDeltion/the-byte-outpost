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

const siteName = "The Byte Outpost";
const siteTitle = `Bekijk elektronica | ${siteName}`;
const siteDescription =
  "Ontdek telefoons, tablets, laptops en computers bij The Byte Outpost. Betrouwbare elektronica voor een eerlijke prijs.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  category: "shopping",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/home/electronics.webp",
        width: 1200,
        height: 680,
        alt: "Laptop op een bureau",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
