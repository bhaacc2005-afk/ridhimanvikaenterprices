import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Industries } from "@/components/home/Industries";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WorkProcess } from "@/components/home/WorkProcess";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: {
    absolute: "Ridhimanvika Enterprises | Official Website",
  },
  description:
    "Welcome to Ridhimanvika Enterprises. Visit our official website to explore our services, learn about our business and get in touch with our team.",
  alternates: {
    canonical: "https://www.ridhimanvikaenterprises.com",
  },
  openGraph: {
    title: "Ridhimanvika Enterprises | Official Website",
    description:
      "Welcome to Ridhimanvika Enterprises. Visit our official website to explore our services, learn about our business and get in touch with our team.",
    url: "https://www.ridhimanvikaenterprises.com",
    siteName: "Ridhimanvika Enterprises",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Services Overview (All 9 Activities) */}
      <ServicesOverview />

      {/* 3. Target Industries */}
      <Industries />

      {/* 4. Value Propositions */}
      <WhyChooseUs />

      {/* 5. 4-Step Work Approach */}
      <WorkProcess />

      {/* 6. About Us / Company Profile (Placed at the end as requested) */}
      <CompanyIntro />

      {/* 7. Final Contact Call to Action */}
      <ContactCTA />
    </>
  );
}
