import Link from "next/link";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowRight, Users, Truck } from "lucide-react";

export function ServicesOverview() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Our Services"
            subtitle="A comprehensive range of contracting, staffing, logistics, and distribution services for diverse organisational needs."
          />
        </ScrollReveal>

        {/* 3x3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((service, index) => (
            <ScrollReveal key={service.slug} delay={index * 60}>
              <Link
                href={`/services#${service.slug}`}
                className="group block bg-white border border-[#E5E7EB] rounded p-7 hover:border-[#B99656]/50 transition-all duration-300 h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#142B45]/5 flex items-center justify-center shrink-0 group-hover:bg-[#142B45]/10 transition-colors">
                    <ServiceIcon name={service.icon} size={20} className="text-[#142B45]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-[#142B45] group-hover:text-[#1C3A5C] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#6B7280] leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-[#B99656] group-hover:text-[#D4B176] transition-colors">
                      Learn More
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* Transport Fleet Operations Highlight */}
        <ScrollReveal delay={150}>
          <div className="mt-14 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Operational Capability
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Transport, Road Carrier &amp; Cargo Freight Operations
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Fleet dispatch, verified warehouse parcel movement, and heavy intermodal container freight solutions.
                </p>
              </div>
              <Link
                href="/services#transport-services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Transport Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <Link href="/services#road-carrier-services" className="relative rounded overflow-hidden group h-40 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/transport/road-carrier-highway-container.jpg"
                  alt="Highway Container Truck & Commercial Road Carrier"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/80 via-[#142B45]/20 to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[11px] font-semibold text-white">
                  Highway Container Carrier
                </span>
              </Link>

              <Link href="/services#goods-transport-agency" className="relative rounded overflow-hidden group h-40 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/transport/goods-consignment-cargo-loading.jpg"
                  alt="Commercial Cargo Consignments & Box Freight Loading"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/80 via-[#142B45]/20 to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[11px] font-semibold text-white">
                  Commercial Cargo Loading
                </span>
              </Link>

              <Link href="/services#transport-services" className="relative rounded overflow-hidden group h-40 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/transport/goods-carrier-heavy-cargo.jpg"
                  alt="Heavy Goods Transport & Commercial Cargo Truck"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/80 via-[#142B45]/20 to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[11px] font-semibold text-white">
                  Heavy Goods Transport
                </span>
              </Link>

              <Link href="/services#transport-services" className="relative rounded overflow-hidden group h-40 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/transport/goods-last-mile-distribution.jpg"
                  alt="Local Goods Cargo & Last-Mile Delivery Vehicle"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/80 via-[#142B45]/20 to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[11px] font-semibold text-white">
                  Last-Mile Cargo Delivery
                </span>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Workforce Staffing & Manpower Deployment Highlight */}
        <ScrollReveal delay={200}>
          <div className="mt-8 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Workforce Mobilization
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Industrial, Technical &amp; Construction Manpower Supply
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Skilled factory operators, daily wage construction crews, and on-site engineering supervisors across commercial projects.
                </p>
              </div>
              <Link
                href="/services#manpower-supply"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Manpower Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              <Link href="/services#manpower-supply" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/manpower/manpower-industrial-factory.jpg"
                  alt="Industrial & Manufacturing Workforce"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Industrial &amp; Plant Workers</p>
                  <p className="text-[10px] text-gray-200">Manufacturing units &amp; production staffing</p>
                </div>
              </Link>

              <Link href="/services#manpower-supply" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/manpower/manpower-construction-briefing.jpg"
                  alt="Construction & Site Operations Labor"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Construction &amp; Site Labor</p>
                  <p className="text-[10px] text-gray-200">Safety-briefed site crews &amp; material handlers</p>
                </div>
              </Link>

              <Link href="/services#manpower-supply" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/manpower/manpower-supervisors-engineers.jpg"
                  alt="Technical Supervisors & Site Engineers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Supervisors &amp; Engineers</p>
                  <p className="text-[10px] text-gray-200">Quality oversight &amp; project management</p>
                </div>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Commercial Housekeeping & Facility Upkeep Highlight */}
        <ScrollReveal delay={250}>
          <div className="mt-8 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Facility Management
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Commercial Housekeeping &amp; Facility Upkeep
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Corporate office cleaning, heavy sanitization, and specialized housekeeping personnel deployment across commercial premises.
                </p>
              </div>
              <Link
                href="/services#housekeeping-services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Housekeeping Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              <Link href="/services#housekeeping-services" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/housekeeping/housekeeping-corporate-facility.jpg"
                  alt="Corporate Office & Hotel Housekeeping Staff"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Corporate &amp; Commercial Cleaning</p>
                  <p className="text-[10px] text-gray-200">Daily office janitorial &amp; premise upkeep</p>
                </div>
              </Link>

              <Link href="/services#housekeeping-services" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/housekeeping/housekeeping-outdoor-sanitation.jpg"
                  alt="Heavy Facility Sanitization & Maintenance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Deep Sanitation &amp; Facility Maintenance</p>
                  <p className="text-[10px] text-gray-200">Outdoor premises, waste clearing &amp; heavy cleaning</p>
                </div>
              </Link>

              <Link href="/services#housekeeping-services" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/housekeeping/housekeeping-transit-public.jpg"
                  alt="Transit Hubs & Public Facility Housekeeping"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Transit &amp; Public Premises</p>
                  <p className="text-[10px] text-gray-200">High-footfall cleaning &amp; institutional sanitation</p>
                </div>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Civil Construction & Infrastructure Contracting Highlight */}
        <ScrollReveal delay={300}>
          <div className="mt-8 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Civil Contracting &amp; Infrastructure
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Civil Construction, Structural Framing &amp; Infrastructure Upkeep
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Reinforcement steel framing, concrete building construction, and elevated bridge &amp; public infrastructure contracting.
                </p>
              </div>
              <Link
                href="/services#civil-contract-works"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Civil Works Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              <Link href="/services#civil-contract-works" className="relative rounded overflow-hidden group h-52 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/civil/civil-construction-reinforcement.jpg"
                  alt="Structural Steel Reinforcement & Building Civil Works"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Structural Concrete &amp; Rebar Reinforcement</p>
                  <p className="text-[10px] text-gray-200">Column cages, structural framing, concrete casting &amp; civil building works</p>
                </div>
              </Link>

              <Link href="/services#civil-contract-works" className="relative rounded overflow-hidden group h-52 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/civil/civil-bridge-infrastructure.jpg"
                  alt="Elevated Bridge & Infrastructure Maintenance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Bridge &amp; Elevated Infrastructure Works</p>
                  <p className="text-[10px] text-gray-200">Structural cabling, elevated corridor maintenance &amp; civil infrastructure contracting</p>
                </div>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Electrical Installation & Contract Works Highlight */}
        <ScrollReveal delay={350}>
          <div className="mt-8 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Electrical Contracting
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Industrial Switchboards, Distribution Panels &amp; Wiring
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Power distribution boards, routine breaker testing, load maintenance, and commercial electrical contract works.
                </p>
              </div>
              <Link
                href="/services#electrical-contract-works"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Electrical Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              <Link href="/services#electrical-contract-works" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/electrical/electrical-panel-switchboard-wiring.jpg"
                  alt="Industrial Electrical Distribution Panel Wiring"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Switchboard &amp; Panel Wiring</p>
                  <p className="text-[10px] text-gray-200">Main distribution boards &amp; busbar routing</p>
                </div>
              </Link>

              <Link href="/services#electrical-contract-works" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/electrical/electrical-testing-distribution-board.jpg"
                  alt="Circuit Testing & Distribution Board Maintenance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Circuit Diagnostics &amp; Testing</p>
                  <p className="text-[10px] text-gray-200">Breaker calibration &amp; line verification</p>
                </div>
              </Link>

              <Link href="/services#electrical-contract-works" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/electrical/electrical-industrial-maintenance-meter.jpg"
                  alt="Industrial Electrical Upkeep & Control Systems"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Load Testing &amp; Safety Audits</p>
                  <p className="text-[10px] text-gray-200">Preventative maintenance &amp; control upkeep</p>
                </div>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Medical & Healthcare Support Highlight */}
        <ScrollReveal delay={400}>
          <div className="mt-8 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Healthcare Support &amp; Distribution
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Institutional Medical Services, Ambulance Fleet &amp; Logistics
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Ambulance fleet mobilization, critical care equipment logistics, emergency patient transfers, and medical supplies support.
                </p>
              </div>
              <Link
                href="/services#medical-surgical-distribution"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Medical Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              <Link href="/services#medical-surgical-distribution" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/medical/medical-ambulance-fleet.jpg"
                  alt="Institutional Ambulance & Medical Fleet"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Ambulance Fleet &amp; Vehicles</p>
                  <p className="text-[10px] text-gray-200">Institutional healthcare transport &amp; fleet operations</p>
                </div>
              </Link>

              <Link href="/services#medical-surgical-distribution" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/medical/medical-emergency-care-interior.jpg"
                  alt="Critical Care & Patient Monitoring Equipment"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Emergency Medical Equipment</p>
                  <p className="text-[10px] text-gray-200">Life support apparatus, vitals monitoring &amp; supplies</p>
                </div>
              </Link>

              <Link href="/services#medical-surgical-distribution" className="relative rounded overflow-hidden group h-44 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/medical/medical-patient-transport-response.jpg"
                  alt="Emergency Patient Transfer & Healthcare Response"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Patient Transfer Coordination</p>
                  <p className="text-[10px] text-gray-200">24/7 hospital mobilization &amp; healthcare support</p>
                </div>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Security Staffing & Premises Access Control Highlight */}
        <ScrollReveal delay={450}>
          <div className="mt-8 bg-white border border-[#E5E7EB] rounded p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B99656]">
                  Premises Security &amp; Vigilance
                </span>
                <h3 className="text-lg font-bold text-[#142B45] mt-1" style={{ fontFamily: "var(--font-heading)" }}>
                  Commercial Security Personnel &amp; Access Control
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Uniformed gate security guards, visitor access management, facility perimeter patrol, and premises vigilance.
                </p>
              </div>
              <Link
                href="/services#security-services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B45] hover:text-[#B99656] transition-colors uppercase tracking-wider shrink-0"
              >
                View Security Details &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              <Link href="/services#security-services" className="relative rounded overflow-hidden group h-52 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/security/security-gate-guard-entrance.jpg"
                  alt="Premises Access Control & Gate Security Officer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Gate Access Control &amp; Guard Staffing</p>
                  <p className="text-[10px] text-gray-200">Entry barrier monitoring, visitor logging &amp; checkpoint security</p>
                </div>
              </Link>

              <Link href="/services#security-services" className="relative rounded overflow-hidden group h-52 bg-gray-100 border border-[#E5E7EB]">
                <img
                  src="/images/security/security-patrol-commercial-perimeter.jpg"
                  alt="Commercial Perimeter Patrol & Vigilance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white">Perimeter Patrol &amp; Property Vigilance</p>
                  <p className="text-[10px] text-gray-200">Commercial grounds patrol, deterrence &amp; asset protection</p>
                </div>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
