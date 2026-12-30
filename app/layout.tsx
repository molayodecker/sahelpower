import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./mobile.css";

const siteDescription =
  "Sahel Power brings mobile EV charging to your home or office in Accra, Ghana. Request a visit and confirm the price before dispatch.";

const ogImage = "/images/accra-charge.webp";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Sahel Power | Mobile EV charging in Ghana",
  description: siteDescription,
  robots: { index: true, follow: true },
  icons: { icon: "/sahel.svg" },
  openGraph: {
    type: "website",
    title: "Sahel Power | Mobile EV charging in Ghana",
    siteName: "Sahel Power",
    description: siteDescription,
    images: [
      {
        url: ogImage,
        alt: "Sahel Power mobile charging van serving an electric vehicle in Accra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahel Power | Mobile EV charging in Ghana",
    description: siteDescription,
    images: [ogImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Sahel Power",
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    },
    {
      "@type": "WebSite",
      name: "Sahel Power",
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    },
    {
      "@type": "WebPage",
      name: "Sahel Power | Mobile EV charging in Ghana",
      description: siteDescription,
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      image: ogImage,
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
