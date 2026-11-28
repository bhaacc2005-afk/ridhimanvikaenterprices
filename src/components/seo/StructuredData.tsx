import { companyInfo } from "@/data/company";
import { services } from "@/data/services";

export function StructuredData() {
  const siteUrl = "https://www.ridhimanvikaenterprises.com";

  const organizationSchema = {
    "@type": ["LocalBusiness", "Organization", "GeneralContractor"],
    "@id": `${siteUrl}/#organization`,
    name: "Ridhimanvika Enterprises",
    legalName: companyInfo.registeredName,
    alternateName: [
      "M/S Ridhimanvika Enterprises",
      "Ridhimanvika",
      "Ridhimanvika Enterprises Telangana",
      "Ridhimanvika Enterprises Hyderabad",
      "RME",
    ],
    url: siteUrl,
    logo: `${siteUrl}/images/transport/road-carrier-highway-container.jpg`,
    image: `${siteUrl}/images/transport/road-carrier-highway-container.jpg`,
    description:
      "M/S Ridhimanvika Enterprises is an officially registered partnership firm (Reg No: 1744 of 2024, Telangana) providing commercial transportation, goods transport agency (GTA), road carrier services, manpower supply, housekeeping, security, electrical & civil contracting, and medical distribution.",
    telephone: companyInfo.phone,
    email: companyInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "H.No. 7-3-169, Gangamma Nilayam, Thirumala Garden, Bandlaguda",
      addressLocality: "Rajendranagar, Ranga Reddy",
      addressRegion: "Telangana",
      postalCode: "500086",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.3315,
      longitude: 78.401,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Telangana",
      },
      {
        "@type": "City",
        name: "Hyderabad",
      },
      {
        "@type": "AdministrativeArea",
        name: "Ranga Reddy",
      },
      {
        "@type": "AdministrativeArea",
        name: "Andhra Pradesh",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "18:30",
      },
    ],
    founder: companyInfo.partners.map((p) => ({
      "@type": "Person",
      name: p.name,
      jobTitle: "Managing Partner",
    })),
    foundingDate: "2024-05-15",
    taxID: `Firm Reg No: ${companyInfo.registrationNumber}`,
    priceRange: "₹₹",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Registered Business Activities & Contract Services",
      itemListElement: services.map((svc, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: svc.title,
          description: svc.shortDescription,
          url: `${siteUrl}/services#${svc.slug}`,
          provider: {
            "@id": `${siteUrl}/#organization`,
          },
        },
      })),
    },
  };

  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Ridhimanvika Enterprises",
    alternateName: "M/S Ridhimanvika Enterprises Official Website",
    description:
      "Official website of M/S Ridhimanvika Enterprises - Multi-service contracting, transport, manpower, facility management, and distribution.",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: "en-IN",
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, websiteSchema],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
