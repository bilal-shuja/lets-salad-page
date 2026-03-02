import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const siteUrl = "https://letsalad.com";

export const metadata: Metadata = {
  title: "LetSalad | Healthy Meals Delivered Daily in Saudi Arabia",
  description:
    "Subscribe to a meal plan, pick your meals, and we'll handle the rest. Fresh, nutritious meals delivered to your door in Riyadh. Bilingual app (English & Arabic).",
  keywords: [
    "meal subscription",
    "healthy meals",
    "Riyadh",
    "Saudi Arabia",
    "meal delivery",
    "diet meals",
    "LetSalad",
  ],
  authors: [{ name: "LetSalad", url: siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "LetSalad",
    title: "LetSalad | Healthy Meals Delivered To Your Door, Every Day",
    description:
      "Subscribe to a meal plan, pick your meals, and we'll handle the rest. Fresh, nutritious, and customized to your goals. Riyadh-first.",
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: "LetSalad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LetSalad | Healthy Meals Delivered Daily",
    description: "Fresh, nutritious meals delivered to your door. Subscribe in the app.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LetSalad",
    description:
      "Healthy meal subscription and delivery app serving Saudi Arabia. Fresh, chef-prepared meals delivered daily.",
    url: siteUrl,
    areaServed: { "@type": "Country", name: "Saudi Arabia" },
    sameAs: [],
  };

  return (
    <html lang="en" className={`${inter.variable} ${cairo.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
