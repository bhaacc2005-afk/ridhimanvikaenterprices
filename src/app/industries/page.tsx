import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/data/industries";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Industries We Serve | M/S Ridhimanvika Enterprises",
  description:
    "Explore the target sectors and client organizations served by M/S Ridhimanvika Enterprises across Telangana, including government departments, corporate facilities, logistics hubs and hospitals.",
  alternates: {
    canonical: "https://www.ridhimanvikaenterprises.com/industries",
  },
};

const industryDetails = [
  {
    name: "Government Departments",
    icon: "Landmark",
    summary:
      "Tender-based contracting, departmental transport arrangements, administrative manpower and civil maintenance works.",
    solutions: [
      "Transport logistics and vehicular arrangements",
      "Clerical, office support and contractual manpower",
      "Institutional premises housekeeping and sanitization",
      "Civil repair, painting and departmental electrical work",
    ],
  },
  {
    name: "Corporate Offices & IT Hubs",
    icon: "Building2",
    summary:
      "Integrated corporate facility management, executive transport arrangements and professional upkeep.",
    solutions: [
      "Daily and specialized corporate housekeeping",
      "Access-trained security staffing and front-desk marshals",
      "Corporate shuttle and daily employee transport coordination",
      "Office electrical repairs, cabling and fixture maintenance",
    ],
  },
  {
    name: "Manufacturing & Industrial Units",
    icon: "Factory",
    summary:
      "Industrial workforce mobilization, heavy freight movement and factory infrastructure maintenance.",
    solutions: [
      "Skilled and semi-skilled industrial labor deployment",
      "Raw material and finished cargo road carrier transport",
      "Factory compound housekeeping and perimeter security",
      "Heavy electrical installations and industrial civil upgrades",
    ],
  },
  {
    name: "Hospitals & Healthcare Institutions",
    icon: "Stethoscope",
    summary:
      "Medical product distribution, sterile environment housekeeping and specialized hospital support staff.",
    solutions: [
      "Medical and surgical consumable supplies distribution",
      "Surgical instrument procurement and institutional supply",
      "Hygiene-focused hospital housekeeping and sanitation",
      "Uninterrupted electrical wiring checks and maintenance",
    ],
  },
  {
    name: "Educational Institutions",
    icon: "GraduationCap",
    summary:
      "Campus facility upkeep, student transport logistics and campus surveillance security personnel.",
    solutions: [
      "Campus-wide housekeeping and groundskeeping teams",
      "Student and faculty fleet transport coordination",
      "Trained security guards for gates, hostels and sports grounds",
      "Building renovation, classroom painting and electrical fixes",
    ],
  },
  {
    name: "Commercial Establishments & Retail",
    icon: "Store",
    summary:
      "Shopping complexes, commercial hubs, showrooms and warehouse facility support.",
    solutions: [
      "Customer-facing commercial housekeeping",
      "Loss prevention and commercial security guards",
      "Goods transport agency logistics for retail restocking",
      "Retail fit-out electrical and interior civil maintenance",
    ],
  },
  {
    name: "Infrastructure & Construction Projects",
    icon: "HardHat",
    summary:
      "On-site civil subcontracting, heavy logistics coordination and site workforce supply.",
    solutions: [
      "Subcontract civil works, masonry and concrete repair",
      "Construction site electrical wiring, earthing and temporary power",
      "Heavy freight logistics and materials road carrier haulage",
      "Unskilled and semi-skilled construction laborers",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <div>
      {/* Banner */}
      <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy-light/90 to-charcoal" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold mb-3">
              <Link href="/" className="hover:underline text-gray-300">Home</Link>
              <span className="text-gray-500">/</span>
              <span>Industries</span>
            </div>
            <h1
              className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Target Industries &amp; Sectors
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-300 leading-relaxed">
              Designed to support organizations across government, private, industrial and institutional sectors with reliable multi-vertical services.
            </p>
          </div>
        </div>
      </section>

      {/* Overview disclaimer */}
      <section className="py-6 bg-light-grey border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-text-muted leading-relaxed">
            <strong>Transparency Notice:</strong> The sectors outlined below represent the operational verticals and target markets tailored to our registered business activities. Specific engagement parameters are evaluated on a per-contract basis.
          </p>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Tailored Solutions Across Industries"
            subtitle="Explore how our integrated contracting and supply capabilities align with the operational needs of key sectors."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {industryDetails.map((ind) => (
              <div
                key={ind.name}
                className="bg-white border border-border rounded p-7 flex flex-col justify-between hover:border-gold/50 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded bg-navy/5 flex items-center justify-center text-navy shrink-0">
                      <ServiceIcon name={ind.icon} size={18} />
                    </div>
                    <h3 className="text-lg font-bold text-navy leading-snug">{ind.name}</h3>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed mb-6">
                    {ind.summary}
                  </p>

                  <div className="pt-4 border-t border-border/80">
                    <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-3">
                      Relevant Offerings:
                    </h4>
                    <ul className="space-y-2">
                      {ind.solutions.map((sol, idx) => (
                        <li key={idx} className="text-xs text-text-dark flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1 shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-border">
                  <Link
                    href={`/contact?industry=${encodeURIComponent(ind.name)}`}
                    className="text-xs font-semibold text-navy hover:text-navy-light uppercase tracking-wider inline-flex items-center gap-1"
                  >
                    Discuss Sector Needs &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-light-grey border border-border rounded p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-lg font-bold text-navy mb-2">Have a Sector-Specific Tender or Requirement?</h3>
            <p className="text-sm text-text-muted mb-6 leading-relaxed">
              We welcome enquiries for contract participation, annual maintenance contracts (AMCs), workforce tenders and supply agreements.
            </p>
            <Button href="/contact" variant="primary" size="md">
              Initiate Corporate Enquiry
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

