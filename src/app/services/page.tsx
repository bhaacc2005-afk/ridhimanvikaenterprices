import type { Metadata } from "next";
import Link from "next/link";
import { services, transportGallery, manpowerGallery, housekeepingGallery, civilGallery, electricalGallery, medicalGallery, securityGallery } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceImageSlider } from "@/components/ui/ServiceImageSlider";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, Truck, Users, ShieldCheck, Sparkles, HardHat, Zap, Stethoscope, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Registered Business Activities & Services | M/S Ridhimanvika Enterprises",
  description:
    "Comprehensive details on all 9 registered business activities of M/S Ridhimanvika Enterprises including transport, road carriers, GTA, manpower staffing, housekeeping, electrical, civil, and medical distribution.",
  alternates: {
    canonical: "https://www.ridhimanvikaenterprises.com/services",
  },
};

export default function ServicesPage() {
  return (
    <div>
      {/* Banner */}
      <section className="bg-[#142B45] py-16 md:py-24 relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B45] via-[#1C3A5C] to-[#252B33]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="gold-accent mb-4" />
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B99656] mt-2 mb-3">
              <Link href="/" className="hover:underline text-gray-300">Home</Link>
              <span className="text-gray-500">/</span>
              <span>Services</span>
            </div>
            <h1
              className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#FFFFFF" }}
            >
              Registered Business Activities
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed">
              Every service provided is registered under our partnership deed, executed with professional diligence, quality controls, and responsible accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Jump Navigation (Responsive Scroll on Mobile & Laptop) */}
      <nav className="bg-[#F5F6F7] border-b border-[#E5E7EB] sticky top-16 z-30 shadow-xs backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-2 sm:gap-6 overflow-x-auto py-2.5 sm:py-3 text-xs font-semibold text-[#6B7280]">
            {services.map((svc) => (
              <li key={svc.slug} className="shrink-0">
                <a
                  href={`#${svc.slug}`}
                  className="hover:text-[#142B45] hover:bg-[#142B45]/5 px-2.5 py-1 rounded transition-colors block text-xs"
                >
                  {svc.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Detailed Services Listing */}
      <div className="divide-y divide-[#E5E7EB]">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`py-12 sm:py-16 md:py-20 lg:py-24 scroll-mt-28 ${isEven ? "bg-white" : "bg-[#F5F6F7]"}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
                  {/* Left Column: Heading, description, highlights, CTA */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded bg-[#142B45] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <ServiceIcon name={service.icon} size={20} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                        Activity #{index + 1}
                      </span>
                    </div>

                    <h2
                      className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#142B45] tracking-tight leading-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.title}
                    </h2>

                    <div className="mt-6 space-y-4 text-[#343A40] text-base md:text-lg leading-relaxed">
                      {service.fullDescription.split("\n\n").map((para, pIdx) => (
                        <p key={pIdx} className={pIdx === 0 ? "font-medium text-[#142B45] leading-relaxed" : "text-[#4B5563] text-sm md:text-base leading-relaxed"}>
                          {para}
                        </p>
                      ))}
                    </div>

                    {/* Quick Highlights Grid */}
                    {service.highlights && service.highlights.length > 0 && (
                      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-white rounded-lg border border-[#E5E7EB] shadow-xs">
                        {service.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="space-y-0.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B99656] block">
                              {h.label}
                            </span>
                            <span className="text-xs font-semibold text-[#142B45] leading-snug block">
                              {h.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Operational Details Cards */}
                    {service.operationalDetails && service.operationalDetails.length > 0 && (
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.operationalDetails.map((op, opIdx) => (
                          <div key={opIdx} className="p-3.5 bg-[#F5F6F7] rounded-lg border border-[#E5E7EB]">
                            <h4 className="text-xs font-bold text-[#142B45] mb-1">{op.title}</h4>
                            <p className="text-xs text-[#6B7280] leading-relaxed">{op.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button href={`/contact?service=${encodeURIComponent(service.title)}`} variant="primary" size="md">
                        Enquire About This Service
                      </Button>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] hover:text-[#B99656] transition-colors"
                      >
                        Request Contract Details <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Sliding Image Gallery & Capabilities Card */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Interactive Photo Slider */}
                    <ServiceImageSlider
                      images={service.images && service.images.length > 0 ? service.images : (service.image ? [{ url: service.image, alt: service.imageAlt || service.title, tag: service.imageTag || service.title }] : [])}
                      title={service.title}
                    />

                    {/* Capabilities Card */}
                    <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 md:p-7 shadow-xs">
                      <h3 className="text-sm font-bold text-[#142B45] uppercase tracking-wider mb-5 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#B99656]" />
                        Key Scope &amp; Deliverables
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3">
                            <CheckCircle2 size={17} className="text-[#B99656] mt-0.5 shrink-0" />
                            <span className="text-sm text-[#343A40] leading-snug">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 pt-5 border-t border-[#E5E7EB]/80">
                        <p className="text-xs text-[#6B7280] leading-relaxed">
                          All contracts, rate quotes, and service level agreements (SLAs) are customized based on client requirements, operating volume, and compliance schedules.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Transport & Logistics Operational Fleet Showcase */}
      <section className="py-20 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Transport &amp; Cargo Fleet Operations
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Comprehensive road transportation, logistics coordination, container freight handling, and scheduled cargo dispatches across business and institutional routes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {transportGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-2.5 left-2.5 bg-[#142B45]/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#B99656]">Operational Fleet</span>
                    <Truck size={14} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#F5F6F7] border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Need Dedicated Fleet or Institutional Cargo Support?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We coordinate daily business routes, factory dispatches, institutional shuttles, and intermodal container freight.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Fleet Proposal
            </Button>
          </div>
        </div>
      </section>

      {/* Workforce Mobilization & Manpower Staffing Showcase */}
      <section className="py-20 bg-[#F5F6F7] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Workforce Deployment &amp; Staffing Operations
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Supplying skilled technicians, semi-skilled industrial workers, site construction crews, and supervisory personnel subject to actual availability and regulatory standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {manpowerGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 bg-[#142B45]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B99656]">Contract Staffing</span>
                    <Users size={16} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Require Manpower Staffing for Your Plant, Site or Facility?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We fulfill contract-based staffing needs, shift workforce management, and specialized project manpower requirements.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Workforce Staffing
            </Button>
          </div>
        </div>
      </section>

      {/* Facility Management & Housekeeping Operations Showcase */}
      <section className="py-20 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Commercial Housekeeping &amp; Facility Upkeep
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Office and commercial cleaning, facility maintenance, transit area sanitization, and professional housekeeping staff deployment across institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {housekeepingGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 bg-[#142B45]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B99656]">Facility Services</span>
                    <Sparkles size={16} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#F5F6F7] border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Looking for Professional Housekeeping &amp; Facility Upkeep?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We provide scheduled daily housekeeping, periodical deep sanitation, and trained cleaning staff for commercial buildings.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Housekeeping Proposal
            </Button>
          </div>
        </div>
      </section>

      {/* Civil Construction & Infrastructure Contracting Showcase */}
      <section className="py-20 bg-[#F5F6F7] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Civil Construction &amp; Infrastructure Contracting
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Execution of civil construction works, reinforcement framing, building repair, and elevated infrastructure maintenance under structured project management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {civilGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 bg-[#142B45]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B99656]">Contracting Works</span>
                    <HardHat size={16} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Plan a Civil Construction or Infrastructure Contract?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We partner with commercial clients, institutions, and project developers for dependable civil execution and site delivery.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Civil Contract Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Electrical Contract Works Showcase */}
      <section className="py-20 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Electrical Installation &amp; Contract Works
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Industrial switchboard wiring, power distribution panel setup, circuit testing, and commercial electrical maintenance by certified technicians.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {electricalGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 bg-[#142B45]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B99656]">Electrical Contracting</span>
                    <Zap size={16} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#F5F6F7] border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Require Commercial Electrical Installation or Maintenance?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We handle building wiring, electrical panel installations, routine load testing, and facility electrical contracts.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Electrical Works Proposal
            </Button>
          </div>
        </div>
      </section>

      {/* Medical & Healthcare Services Showcase */}
      <section className="py-20 bg-[#F5F6F7] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Medical &amp; Healthcare Support Services
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Institutional ambulance fleet mobilization, emergency patient transfer support, critical care equipment logistics, and medical supplies distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {medicalGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 bg-[#142B45]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B99656]">Medical Support</span>
                    <Stethoscope size={16} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Partner With Us for Healthcare Fleet &amp; Medical Logistics?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We coordinate institutional ambulance support, hospital fleet management, and medical equipment delivery to healthcare establishments.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Medical Services Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Security Staffing & Premises Access Control Showcase */}
      <section className="py-20 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="gold-accent mx-auto mb-4" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Commercial Security Staffing &amp; Access Management
            </h2>
            <p className="mt-3 text-sm text-[#6B7280] leading-relaxed">
              Trained security personnel deployment, gate access control, visitor monitoring, and perimeter vigilance for commercial establishments and facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {securityGallery.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded overflow-hidden shadow-xs hover:border-[#142B45] transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 bg-[#142B45]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#142B45] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#B99656]">Security Deployment</span>
                    <Shield size={16} className="text-[#142B45]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#F5F6F7] border border-[#E5E7EB] rounded p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B45]">
                Require Professional Security Staffing for Your Premises?
              </h4>
              <p className="text-xs text-[#6B7280]">
                We coordinate security guards, entrance gate access management, and facility vigilance subject to applicable regulatory standards.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md" className="shrink-0">
              Request Security Staffing
            </Button>
          </div>
        </div>
      </section>

      {/* Additional Activities Notice (Item 10 in Deed) */}
      <section className="py-16 bg-[#142B45] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="gold-accent mx-auto mb-4" />
          <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#FFFFFF" }}>
            Other Agreed Business Activities
          </h2>
          <p className="mt-4 text-gray-200 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            In accordance with the registered partnership deed, M/S Ridhimanvika Enterprises is empowered to undertake other profitable contracting, distribution, and commercial activities mutually agreed upon by its partners, subject to applicable approvals and regulatory standards.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="outline" size="md">
              Discuss Custom Contract Requirements
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
