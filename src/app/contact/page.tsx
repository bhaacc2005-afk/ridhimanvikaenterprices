import type { Metadata } from "next";
import Link from "next/link";
import { companyInfo } from "@/data/company";
import { ContactForm } from "@/components/ui/ContactForm";
import { MapPin, Phone, Mail, Building, FileText, Clock, Users } from "lucide-react";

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
              Contact &amp; Contract Enquiries
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed">
              Connect with our management team to discuss tenders, corporate service requirements, or institutional partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick Direct Tap Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            <a
              href={`tel:${companyInfo.phone}`}
              className="flex items-center gap-4 p-5 bg-[#F5F6F7] border border-[#E5E7EB] rounded hover:border-[#142B45] transition-colors group"
            >
              <div className="w-12 h-12 rounded bg-[#142B45]/5 flex items-center justify-center text-[#142B45] group-hover:bg-[#142B45] group-hover:text-white transition-colors shrink-0">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B7280] font-medium">Telephone Call</p>
                <p className="text-sm font-bold text-[#142B45] mt-0.5">{companyInfo.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${companyInfo.email}?subject=Service%20Requirement%20Enquiry`}
              className="flex items-center gap-4 p-5 bg-[#F5F6F7] border border-[#E5E7EB] rounded hover:border-[#142B45] transition-colors group"
            >
              <div className="w-12 h-12 rounded bg-[#142B45]/5 flex items-center justify-center text-[#142B45] group-hover:bg-[#142B45] group-hover:text-white transition-colors shrink-0">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B7280] font-medium">Official Email</p>
                <p className="text-sm font-bold text-[#142B45] mt-0.5">{companyInfo.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 bg-[#F5F6F7] border border-[#E5E7EB] rounded sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 rounded bg-[#142B45]/5 flex items-center justify-center text-[#142B45] shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B7280] font-medium">Operating Hours</p>
                <p className="text-sm font-bold text-[#142B45] mt-0.5">Mon – Sat: 9:30 AM – 6:30 PM</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Send a Service Requirement Form */}
            <div className="lg:col-span-7">
              <span className="gold-accent mb-4" />
              <h2
                className="text-2xl md:text-3xl font-bold text-[#142B45] mt-4 tracking-tight mb-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Send a Service Requirement
              </h2>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-8">
                Please provide your project scope, service needed, or contract specifications below:
              </p>

              <div className="bg-[#F5F6F7]/50 border border-[#E5E7EB] p-6 md:p-8 rounded">
                <ContactForm />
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
