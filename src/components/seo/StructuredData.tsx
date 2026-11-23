import { companyInfo } from "@/data/company";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: companyInfo.registeredName,
    alternateName: companyInfo.name,
    description:
      "Registered partnership firm providing transportation, manpower, facility management, security, electrical and civil contract works, and medical distribution solutions.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "H.No. 7-3-169, Gangamma Nilayam, Thirumala Garden, Bandlaguda",
      addressLocality: "Rajendranagar, Ranga Reddy",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    telephone: companyInfo.phone,
    email: companyInfo.email,
    founder: companyInfo.partners.map((p) => ({
      "@type": "Person",
      name: p.name,
    })),
    foundingDate: "2024-05-15",
    legalName: companyInfo.registeredName,
    taxID: "Firm Reg No: " + companyInfo.registrationNumber,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

