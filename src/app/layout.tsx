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
    default: "Ridhimanvika Enterprises | Official Website | Multi-Service Contracting & Logistics",
    template: "%s | Ridhimanvika Enterprises",
  },
  description:
    "Official website of M/S Ridhimanvika Enterprises (Firm Reg: 1744 of 2024, Telangana). Premier provider of commercial transportation, goods transport agency (GTA), road carrier services, manpower supply, corporate housekeeping, security personnel, electrical & civil contracting, and medical distribution in Hyderabad, Telangana, and across India.",
  keywords: [
    "Ridhimanvika Enterprises",
    "M/S Ridhimanvika Enterprises",
    "Ridhimanvika",
    "Ridhimanvika Enterprises Hyderabad",
    "Ridhimanvika Enterprises Telangana",
    "Ridhimanvika Enterprises Bandlaguda",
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
    "facility housekeeping services Ranga Reddy",
    "civil construction contracting Hyderabad",
    "commercial electrical contracting Telangana",
    "medical surgical supplies distribution Hyderabad",
    "Bhookya Ganapathi",
    "Eslavath Sumalatha",
    "multi service contracting firm India",
  ],
  authors: [{ name: "Ridhimanvika Enterprises", url: siteUrl }],
  creator: "M/S Ridhimanvika Enterprises",
  publisher: "M/S Ridhimanvika Enterprises",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Ridhimanvika Enterprises | Multi-Service Contracting & Logistics",
    description:
      "M/S Ridhimanvika Enterprises is a registered partnership firm delivering verified transportation, manpower staffing, housekeeping, electrical & civil works, and medical distribution.",
    url: siteUrl,
    siteName: "Ridhimanvika Enterprises",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/transport/road-carrier-highway-container.jpg",
        width: 1200,
        height: 630,
        alt: "M/S Ridhimanvika Enterprises - Corporate Operations & Logistics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ridhimanvika Enterprises | Official Website",
    description:
      "Registered partnership firm delivering commercial transport, manpower, facility housekeeping, civil & electrical contract works.",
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
        <link rel="canonical" href={siteUrl} />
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
