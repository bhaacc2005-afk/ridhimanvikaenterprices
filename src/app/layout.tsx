import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";
import "./globals.css";

const siteUrl = "https://www.ridhimanvikaenterprises.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ridhimanvika Enterprises | Official Website",
    template: "%s | Ridhimanvika Enterprises",
  },
  description:
    "Welcome to Ridhimanvika Enterprises. Visit our official website to explore our services, learn about our business and get in touch with our team.",
  keywords: [
    "Ridhimanvika Enterprises",
    "M/S Ridhimanvika Enterprises",
    "Ridhimanvika",
    "Ridhimanvika Enterprises Hyderabad",
    "Ridhimanvika Enterprises Telangana",
    "Ridhimanvika Enterprises Gandipet",
    "Ridhimanvika Enterprises Himayath Sagar",
    "Ridhimanvika Enterprises official website",
    "ridhimanvikaenterprises.com",
    "Ridhimanvika transport services",
    "Ridhimanvika manpower supply",
    "Ridhimanvika road carrier",
    "Ridhimanvika civil contract works",
    "Ridhimanvika electrical contract",
    "Ridhimanvika housekeeping",
    "commercial road carrier Telangana",
    "goods transport agency Hyderabad",
    "manpower staffing Telangana",
    "facility housekeeping services Hyderabad",
    "civil construction contracting Hyderabad",
    "commercial electrical contracting Telangana",
    "medical surgical supplies distribution Hyderabad",
    "multi service contracting company India",
  ],
  authors: [{ name: "Ridhimanvika Enterprises", url: siteUrl }],
  creator: "Ridhimanvika Enterprises",
  publisher: "Ridhimanvika Enterprises",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: "Ridhimanvika Enterprises | Official Website",
    description:
      "Welcome to Ridhimanvika Enterprises. Visit our official website to explore our services, learn about our business and get in touch with our team.",
    url: siteUrl,
    siteName: "Ridhimanvika Enterprises",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/transport/road-carrier-highway-container.jpg",
        width: 1200,
        height: 630,
        alt: "Ridhimanvika Enterprises - Official Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ridhimanvika Enterprises | Official Website",
    description:
      "Welcome to Ridhimanvika Enterprises. Visit our official website to explore our services, learn about our business and get in touch with our team.",
    images: ["/images/transport/road-carrier-highway-container.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-placeholder",
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=3", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico?v=3", sizes: "48x48" },
    ],
    shortcut: "/favicon.png?v=3",
    apple: "/icon-512.png?v=3",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon.png?v=3" />
        <link rel="icon" type="image/x-icon" sizes="48x48" href="/favicon.ico?v=3" />
        <link rel="shortcut icon" href="/favicon.png?v=3" />
        <link rel="apple-touch-icon" sizes="512x512" href="/icon-512.png?v=3" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <StructuredData />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
