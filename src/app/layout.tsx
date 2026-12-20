import { Geist, Geist_Mono } from "next/font/google";

import { site, siteMetadata, siteStructuredData, siteViewport } from "@/config/metadata";

import "./globals.css";

export const metadata = siteMetadata;
export const viewport = siteViewport;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={site.language}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full overscroll-y-none antialiased scrollbar-gutter-stable motion-safe:scroll-smooth`}
    >
      <body className="min-h-full bg-background font-sans text-base text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
