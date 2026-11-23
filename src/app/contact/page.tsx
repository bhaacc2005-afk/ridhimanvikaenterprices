import type { Metadata } from "next";
import Link from "next/link";
import { companyInfo } from "@/data/company";
import { MapPin, Phone, Mail, Building, FileText, Clock, Users, ArrowUpRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us & Business Enquiries | M/S Ridhimanvika Enterprises",
  description:
    "Get in touch with M/S Ridhimanvika Enterprises for tenders, service contracts, manpower supply, transport, or distribution enquiries.",
};

export default function ContactPage() {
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
              <span>Contact Us</span>
            </div>
            <h1
              className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-heading)", color: "#FFFFFF" }}
            >
              Contact &amp; Corporate Enquiries
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed">
              Connect directly with our partnership management to discuss tenders, corporate service requirements, or institutional contracting.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Direct Engagement Channels & Workflow */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="gold-accent mb-4" />
                <h2
                  className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Direct Communication Channels
                </h2>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  For immediate service enquiries, tender proposals, or contract discussions, please contact our managing partners directly via telephone or official email:
                </p>
              </div>

              {/* Direct Tap Action Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="p-6 bg-[#F5F6F7] border border-[#E5E7EB] rounded hover:border-[#142B45] transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded bg-[#142B45]/5 flex items-center justify-center text-[#142B45] group-hover:bg-[#142B45] group-hover:text-white transition-colors">
                      <Phone size={22} />
                    </div>
                    <ArrowUpRight size={18} className="text-[#6B7280] group-hover:text-[#142B45] transition-colors" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B99656]">Telephone Call</span>
                    <h3 className="text-base font-bold text-[#142B45] mt-1">{companyInfo.phone}</h3>
                    <p className="text-xs text-[#6B7280] mt-1">Tap to dial management directly</p>
                  </div>
                </a>

                <a
                  href={`mailto:${companyInfo.email}?subject=Service%20Requirement%20Enquiry`}
                  className="p-6 bg-[#F5F6F7] border border-[#E5E7EB] rounded hover:border-[#142B45] transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded bg-[#142B45]/5 flex items-center justify-center text-[#142B45] group-hover:bg-[#142B45] group-hover:text-white transition-colors">
                      <Mail size={22} />
                    </div>
                    <ArrowUpRight size={18} className="text-[#6B7280] group-hover:text-[#142B45] transition-colors" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B99656]">Official Email</span>
                    <h3 className="text-base font-bold text-[#142B45] mt-1 break-all">{companyInfo.email}</h3>
                    <p className="text-xs text-[#6B7280] mt-1">Tap to write with project details</p>
                  </div>
                </a>
              </div>

              {/* Engagement Process Information */}
              <div className="bg-[#F5F6F7]/60 border border-[#E5E7EB] rounded p-6 md:p-8">
                <h3 className="text-base font-bold text-[#142B45] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  Corporate Engagement Process
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-6">
                  We operate as a registered partnership firm providing transparent, legally compliant services. Here is how we engage with new clients and organizations:
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#B99656] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#142B45]">1. Direct Requirement Discussion</h4>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Call or email us with your project scope, fleet requirements, manpower count, or facility specifications.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#B99656] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#142B45]">2. Scope Assessment &amp; Feasibility</h4>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Managing partners evaluate resource availability, operational routes, and regulatory compliance.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#B99656] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#142B45]">3. Formal Commercial Proposal</h4>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Issuance of transparent rates, service level terms, and partnership credentials for your procurement review.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#B99656] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#142B45]">4. Agreement &amp; Resource Mobilization</h4>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Execution of formal partnership contracts and deployment of dedicated workforce, fleet, or equipment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Official Details & Credentials */}
            <div className="lg:col-span-5 space-y-6">
              {/* Registered Address */}
              <div className="bg-[#F5F6F7] border border-[#E5E7EB] rounded p-7">
                <h3 className="text-sm font-bold text-[#142B45] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-[#B99656]" />
                  Registered Business Address
                </h3>
                <p className="text-sm text-[#343A40] leading-relaxed">
                  <strong>M/S RIDHIMANVIKA ENTERPRISES</strong>
                  <br />
                  {companyInfo.address.line1}
                  <br />
                  {companyInfo.address.line2}
                  <br />
                  {companyInfo.address.line3}
                  <br />
                  {companyInfo.address.state}, {companyInfo.address.country}
                </p>
              </div>

              {/* Partners & Firm Management */}
              <div className="bg-white border border-[#E5E7EB] rounded p-7">
                <h3 className="text-sm font-bold text-[#142B45] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Users size={18} className="text-[#B99656]" />
                  Firm Management
                </h3>
                <div className="space-y-3">
                  {companyInfo.partners.map((partner) => (
                    <div key={partner.name} className="p-3 bg-[#F5F6F7] rounded border border-[#E5E7EB]">
                      <p className="text-sm font-bold text-[#142B45]">{partner.name}</p>
                      <p className="text-xs text-[#6B7280]">Partner ({partner.share} Share)</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statutory Credentials */}
              <div className="bg-white border border-[#E5E7EB] rounded p-7">
                <h3 className="text-sm font-bold text-[#142B45] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-[#B99656]" />
                  Statutory Registration
                </h3>
                <dl className="text-xs space-y-2.5 text-[#343A40]">
                  <div className="flex justify-between pb-2 border-b border-[#E5E7EB]">
                    <dt className="text-[#6B7280]">Firm Reg. Number:</dt>
                    <dd className="font-semibold text-[#142B45]">{companyInfo.registrationNumber}</dd>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#E5E7EB]">
                    <dt className="text-[#6B7280]">Registering Authority:</dt>
                    <dd className="font-semibold text-[#142B45]">Registrar of Firms, Ranga Reddy</dd>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#E5E7EB]">
                    <dt className="text-[#6B7280]">Entity Type:</dt>
                    <dd className="font-semibold text-[#142B45]">Partnership Firm</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Commencement Date:</dt>
                    <dd className="font-semibold text-[#142B45]">{companyInfo.commencementDate}</dd>
                  </div>
                </dl>
              </div>

              {/* Operating Hours */}
              <div className="bg-[#F5F6F7] border border-[#E5E7EB] rounded p-7">
                <h3 className="text-sm font-bold text-[#142B45] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Clock size={18} className="text-[#B99656]" />
                  Operational Hours
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  Monday to Saturday: 9:30 AM – 6:30 PM IST
                  <br />
                  Emergency logistics &amp; operational dispatch: 24x7 support for contracted clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
