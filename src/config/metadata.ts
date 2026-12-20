import type { Metadata, Viewport } from "next";

import { socialLinks } from "./social-links";

export const site = {
  name: "Arham Khan",
  title: "Arham Khan | Software Engineer",
  description:
    "A software engineer trying to make software simpler. Building products, maintaining open source projects and learning a bit of design along the way.",
  url: "https://arhamkhnz.com",
  language: "en",
  locale: "en_IN",
  themeColor: "#fafafa",
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: `@${new URL(socialLinks.x).pathname.split("/").filter(Boolean)[0]}`,
    images: [{ url: "/opengraph-image", alt: site.title }],
  },
  robots: {
    "max-image-preview": "large",
  },
};

export const siteViewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "light",
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: ["Mohammed Arham Khan", "arhamkhnz"],
      url: site.url,
      image: new URL("/images/avatar-childhood.webp", site.url).href,
      description: site.description,
      jobTitle: "Software Engineer",
      sameAs: [socialLinks.x, socialLinks.github].map((link) => {
        const url = new URL(link);
        url.search = "";
        return url.href;
      }),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: site.language,
      author: { "@id": `${site.url}/#person` },
    },
  ],
};
