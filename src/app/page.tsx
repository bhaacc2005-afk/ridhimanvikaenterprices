import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Industries } from "@/components/home/Industries";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WorkProcess } from "@/components/home/WorkProcess";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { CompanyCredentials } from "@/components/home/CompanyCredentials";
import { ContactCTA } from "@/components/home/ContactCTA";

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

      {/* 7. Official Company Credentials */}
      <CompanyCredentials />

      {/* 8. Final Contact Call to Action */}
      <ContactCTA />
    </>
  );
}
