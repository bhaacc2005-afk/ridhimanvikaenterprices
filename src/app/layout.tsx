import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "M/S Ridhimanvika Enterprises | Multi-Service Contracting & Business Solutions",
    template: "%s | Ridhimanvika Enterprises",
  },
  description:
    "M/S Ridhimanvika Enterprises is a registered partnership firm providing transportation, manpower supply, housekeeping, security, electrical & civil contract works, and medical distribution services across Telangana, India.",
  keywords: [
    "contracting services",
    "manpower supply",
    "housekeeping services",
    "transport services",
    "civil contract works",
    "electrical contract works",
    "security services",
    "medical distribution",
    "Telangana",
    "India",
  ],
  openGraph: {
    title: "M/S Ridhimanvika Enterprises | Multi-Service Contracting & Business Solutions",
    description:
      "Delivering integrated transportation, manpower, facility management, contracting and distribution solutions for businesses and institutions.",
    type: "website",
    locale: "en_IN",
    siteName: "Ridhimanvika Enterprises",
  },
  robots: {
    index: true,
    follow: true,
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
