import Link from "next/link";
import { companyInfo, navigationLinks, getWhatsAppUrl } from "@/data/company";
import { services } from "@/data/services";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* Gold accent line */}
      <div className="h-1 bg-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Company Info */}
          <div>
            <h3
              className="text-white font-bold tracking-[0.12em] text-sm uppercase mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ridhimanvika Enterprises
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              A registered partnership firm providing multi-service contracting
              and business solutions across transportation, manpower, facility
              management, and more.
            </p>
            <div className="flex items-start gap-2 text-gray-400 text-sm">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>{companyInfo.address.full}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={`tel:${companyInfo.phone}`} className="hover:text-white transition-colors">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <WhatsAppIcon size={16} className="mt-0.5 shrink-0 fill-[#25D366]" />
                <a
                  href={getWhatsAppUrl(companyInfo.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  WhatsApp: {companyInfo.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-white transition-colors">
                  {companyInfo.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-gray-700">
              <p className="text-gray-500 text-xs">
                Registered Partnership Firm
                <br />
                Reg. No. {companyInfo.registrationNumber}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-xs">
              &copy; 2024 M/S Ridhimanvika Enterprises. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-gray-500 text-xs hover:text-gray-300 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="text-gray-500 text-xs hover:text-gray-300 transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

