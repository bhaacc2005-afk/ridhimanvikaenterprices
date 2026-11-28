import type { Metadata } from "next";
import Link from "next/link";
import { companyInfo, businessApproachSteps } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, Target, Eye, Building2, Phone, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us & Corporate Profile | M/S Ridhimanvika Enterprises",
  description:
    "Learn about M/S Ridhimanvika Enterprises in Bandlaguda, Rajendranagar, Hyderabad delivering multi-service contracting and business solutions.",
  alternates: {
    canonical: "https://www.ridhimanvikaenterprises.com/about",
  },
};

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy-light/90 to-charcoal" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold mb-3">
              <Link href="/" className="hover:underline text-gray-300">Home</Link>
              <span className="text-gray-500">/</span>
              <span>About Us</span>
            </div>
            <h1
              className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Corporate Overview &amp; Background
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-300 leading-relaxed">
              Committed to responsible execution, dependable multi-sector coordination and long-term organizational partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Firm Profile Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <h2
                className="text-2xl md:text-3xl font-bold text-navy tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                A Structured Approach to Business Solutions
              </h2>
              <div className="mt-6 space-y-4 text-text-dark leading-relaxed">
                <p>
                  <strong>M/S Ridhimanvika Enterprises</strong> is a multi-sector contracting and service organization operating in Ranga Reddy District, Telangana.
                </p>
                <p className="text-text-muted">
                  Established to meet the multi-disciplinary operational and contracting needs of institutions, private enterprises, commercial premises and governmental entities.
                </p>
                <p className="text-text-muted">
                  Unlike single-focus agencies, Ridhimanvika Enterprises coordinates diverse essential business verticals under one transparent corporate banner—ranging from transportation and manpower supply to specialized civil and electrical works, institutional housekeeping, security staffing and medical product distribution.
                </p>
              </div>

              {/* Need Discussion Section */}
              <div className="mt-10 pt-8 border-t border-border">
                <h3 className="text-lg font-semibold text-navy mb-2">
                  Need Discussion?
                </h3>
                <p className="text-sm text-text-muted mb-4">
                  Connect directly with our team to discuss your requirements, project scope or service enquiries.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="bg-light-grey border border-border p-5 rounded hover:border-navy/40 hover:scale-[1.02] hover:shadow-sm active:scale-[0.99] transition-all duration-200 cursor-pointer block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-navy/10 flex items-center justify-center text-navy shrink-0">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm">Call Us Directly</p>
                        <p className="text-xs text-text-muted">{companyInfo.phone}</p>
                      </div>
                    </div>
                  </a>
                  <Link
                    href="/contact"
                    className="bg-light-grey border border-border p-5 rounded hover:border-navy/40 hover:scale-[1.02] hover:shadow-sm active:scale-[0.99] transition-all duration-200 cursor-pointer block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-navy/10 flex items-center justify-center text-navy shrink-0">
                        <MessageSquare size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-navy text-sm">Discuss Requirements</p>
                        <p className="text-xs text-text-muted">Submit an enquiry online &rarr;</p>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Corporate Overview Sidebar */}
            <div className="lg:col-span-5 bg-light-grey border border-border rounded p-8">
              <div className="flex items-center gap-3 pb-6 border-b border-border">
                <Building2 className="text-gold" size={24} />
                <h3 className="text-base font-bold text-navy uppercase tracking-wider">
                  Corporate Overview
                </h3>
              </div>
              <dl className="divide-y divide-border/60 mt-4 text-sm">
                <div className="py-3">
                  <dt className="text-text-muted text-xs uppercase font-medium">Organization Name</dt>
                  <dd className="text-navy font-semibold mt-0.5">{companyInfo.registeredName}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-text-muted text-xs uppercase font-medium">Service Verticals</dt>
                  <dd className="text-navy font-semibold mt-0.5">9+ Core Contracting &amp; Service Divisions</dd>
                </div>
                <div className="py-3">
                  <dt className="text-text-muted text-xs uppercase font-medium">Service Coverage</dt>
                  <dd className="text-navy font-semibold mt-0.5">Hyderabad, Telangana &amp; Pan-India</dd>
                </div>
                <div className="py-3">
                  <dt className="text-text-muted text-xs uppercase font-medium">Principal Place of Business</dt>
                  <dd className="text-text-dark text-xs mt-1 leading-relaxed">{companyInfo.address.full}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-20 bg-light-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Operational Principles"
            subtitle="The fundamental standards guiding our service execution and customer engagements."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-border rounded p-8">
              <div className="w-12 h-12 rounded bg-navy/5 flex items-center justify-center text-navy mb-5">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-navy mb-3">Statutory &amp; Quality Compliance</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                We operate strictly within verified regulatory frameworks, prioritizing legitimate permits, appropriate staffing licenses and statutory adherence across all contracts.
              </p>
            </div>
            <div className="bg-white border border-border rounded p-8">
              <div className="w-12 h-12 rounded bg-navy/5 flex items-center justify-center text-navy mb-5">
                <Target size={24} />
              </div>
              <h3 className="text-lg font-bold text-navy mb-3">Professional Coordination</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Whether supplying logistics trucks, mobilizing workforce contingents or executing electrical installations, we assign dedicated operational points of contact.
              </p>
            </div>
            <div className="bg-white border border-border rounded p-8">
              <div className="w-12 h-12 rounded bg-navy/5 flex items-center justify-center text-navy mb-5">
                <Eye size={24} />
              </div>
              <h3 className="text-lg font-bold text-navy mb-3">Direct Accountability</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Clients interface directly with our management team, ensuring swift decisions, transparent billing and reliable escalation resolutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Process Recap */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How We Engage"
            subtitle="Clear, predictable milestones from initial requirement analysis to sustained contract review."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessApproachSteps.map((step) => (
              <div key={step.number} className="border border-border rounded p-6 bg-white relative">
                <span className="text-3xl font-extrabold text-gold/80 block mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  {step.number}
                </span>
                <h4 className="text-base font-bold text-navy mb-2">{step.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button href="/contact" variant="primary" size="lg">
              Discuss Your Contract Needs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

