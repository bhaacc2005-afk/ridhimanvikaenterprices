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
      "M/S Ridhimanvika Enterprises provides commercial transportation, goods transport agency (GTA), road carrier services, manpower supply, housekeeping, security, electrical & civil contracting and medical distribution.",
    telephone: companyInfo.phone,
    email: companyInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hno 4-23/3/part, Himayath Sagar, Gandipet",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500091",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.3265,
      longitude: 78.3614,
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
        name: "Gandipet",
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
    priceRange: "₹₹",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Business Activities & Contract Services",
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
      "Official website of M/S Ridhimanvika Enterprises - Multi-service contracting, transport, manpower, facility management and distribution.",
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
