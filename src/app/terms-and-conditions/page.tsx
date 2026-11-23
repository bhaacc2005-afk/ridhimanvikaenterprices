import type { Metadata } from "next";
import Link from "next/link";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms and Conditions | M/S Ridhimanvika Enterprises",
  description:
    "Terms and conditions governing the use of the M/S Ridhimanvika Enterprises website and commercial engagement terms.",
};

export default function TermsAndConditionsPage() {
  return (
    <div>
      {/* Banner */}
      <section className="bg-navy py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold mb-2">
              <Link href="/" className="hover:underline text-gray-300">Home</Link>
              <span className="text-gray-500">/</span>
              <span>Terms &amp; Conditions</span>
            </div>
            <h1
              className="text-2xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-sm text-gray-300">
              Applicable to Website Browsing &amp; Preliminary Enquiries
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-text-dark text-sm leading-relaxed space-y-8">
          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              1. General Information
            </h2>
            <p>
              This website is operated by <strong>M/S Ridhimanvika Enterprises</strong>, a partnership firm registered under the Indian Partnership Act, 1932 (Firm Reg No. 1744 of 2024, Registrar of Firms, Ranga Reddy, Telangana). By accessing or using this website, you agree to comply with and be bound by the following terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              2. Informational Purpose &amp; No Binding Offer
            </h2>
            <p>
              The materials and service descriptions presented on this website are for informational and business introduction purposes only. No content on this website constitutes a formal binding quotation, legal tender submission, or contractual warranty. Formal commercial engagements are governed strictly by signed work orders, bilateral contracts, or approved tender agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              3. Service Availability &amp; Regulatory Licences
            </h2>
            <p>
              Specific services, including but not limited to manpower deployment and security personnel provisioning, are offered subject to actual candidate availability, operational feasibility, and adherence to applicable statutory licences, approvals, and regulatory requirements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              4. Intellectual Property
            </h2>
            <p>
              The corporate name &quot;M/S Ridhimanvika Enterprises&quot;, logo, textual content, layouts, and compilation are the proprietary property of the firm. Unauthorised copying, reproduction, or redistribution without prior written consent is prohibited.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              5. Limitation of Liability
            </h2>
            <p>
              While reasonable efforts are made to ensure accuracy, the firm assumes no liability for technical discrepancies, temporary website downtime, or errors in preliminary web communications.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              6. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These terms and any disputes arising out of the use of this website shall be governed by and construed in accordance with the laws of India. Courts situated in Ranga Reddy District / Hyderabad, Telangana shall have exclusive jurisdiction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

