import type { Metadata } from "next";
import Link from "next/link";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy | M/S Ridhimanvika Enterprises",
  description:
    "Privacy policy and data protection practices of M/S Ridhimanvika Enterprises.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      {/* Banner */}
      <section className="bg-navy py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold mb-2">
              <Link href="/" className="hover:underline text-gray-300">Home</Link>
              <span className="text-gray-500">/</span>
              <span>Privacy Policy</span>
            </div>
            <h1
              className="text-2xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-gray-300">
              Effective Date: May 15, 2024
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-text-dark text-sm leading-relaxed space-y-8">
          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              1. Introduction
            </h2>
            <p>
              M/S Ridhimanvika Enterprises (&quot;the Firm&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is a registered partnership firm located at H.No. 7-3-169, Gangamma Nilayam, Thirumala Garden, Bandlaguda, Rajendranagar, Ranga Reddy, Telangana. We are committed to safeguarding the privacy of business representatives, clients, and website visitors who engage with us.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              2. Information We Collect
            </h2>
            <p>When you submit an enquiry through our corporate portal or communicate with us, we may collect:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-text-muted">
              <li>Contact details: Name, designation, company or institutional affiliation, email address, and phone number.</li>
              <li>Service requirements: Project descriptions, technical specifications, and location criteria.</li>
              <li>Technical data: Standard server log parameters including IP address, browser type, and page access timestamps.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              3. Purpose of Processing
            </h2>
            <p>We process collected data exclusively for legitimate commercial purposes:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-text-muted">
              <li>Responding to tenders, quotes, and contract feasibility enquiries.</li>
              <li>Executing and coordinating contracted transport, manpower, or contracting works.</li>
              <li>Fulfilling legal, statutory, and tax compliance obligations under Indian law.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              4. Data Protection &amp; Confidentiality
            </h2>
            <p>
              We implement reasonable security practices to protect client information against unauthorized access, loss, or misuse. We do not sell, rent, or trade personal or commercial contact information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              5. Statutory Disclosure
            </h2>
            <p>
              Information may be disclosed to government bodies, regulatory authorities, or judicial entities only when strictly mandated under applicable legislation or legal proceedings.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              6. Contact for Privacy Enquiries
            </h2>
            <p>
              For questions regarding our privacy practices, please contact us at:
              <br />
              <strong>M/S RIDHIMANVIKA ENTERPRISES</strong>
              <br />
              Email: {companyInfo.email}
              <br />
              Address: {companyInfo.address.full}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
