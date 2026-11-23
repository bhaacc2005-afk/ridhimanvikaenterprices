import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Partnership firm with multi-sector capabilities",
  "Transportation, manpower, and facility management",
  "Electrical and civil contracting works",
  "Medical and surgical product distribution",
];

export function CompanyIntro() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div>
              <span className="gold-accent mb-4" />
              <h2
                className="text-3xl md:text-4xl font-bold text-navy mt-4 tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Building Business Relationships Through Reliable Services
              </h2>
              <p className="mt-6 text-text-dark leading-relaxed">
                Ridhimanvika Enterprises is a registered partnership firm operating
                across multiple service sectors, with a commitment to professional
                service delivery, structured coordination, and building lasting
                business relationships.
              </p>
              <p className="mt-4 text-text-muted leading-relaxed">
                Our activities span transportation, road carrier services, goods
                transport, manpower supply, housekeeping, security, electrical and
                civil contract works, and medical and surgical product distribution.
                We work with government departments, private organisations,
                institutions, and commercial establishments.
              </p>
              <ul className="mt-8 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-gold mt-0.5 shrink-0" />
                    <span className="text-sm text-text-dark">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Block */}
            <div className="relative">
              <div className="bg-light-grey rounded p-8 md:p-10">
                <div className="space-y-6">
                  <div className="border-l-2 border-gold pl-5">
                    <p className="text-sm uppercase tracking-wider text-text-muted font-medium">
                      Registered Firm
                    </p>
                    <p className="text-navy font-semibold mt-1">
                      M/S Ridhimanvika Enterprises
                    </p>
                  </div>
                  <div className="border-l-2 border-gold pl-5">
                    <p className="text-sm uppercase tracking-wider text-text-muted font-medium">
                      Registration
                    </p>
                    <p className="text-navy font-semibold mt-1">
                      Firm No. 1744 of 2024
                    </p>
                  </div>
                  <div className="border-l-2 border-gold pl-5">
                    <p className="text-sm uppercase tracking-wider text-text-muted font-medium">
                      Business Verticals
                    </p>
                    <p className="text-navy font-semibold mt-1">
                      9+ Registered Service Categories
                    </p>
                  </div>
                  <div className="border-l-2 border-gold pl-5">
                    <p className="text-sm uppercase tracking-wider text-text-muted font-medium">
                      Location
                    </p>
                    <p className="text-navy font-semibold mt-1">
                      Ranga Reddy, Telangana, India
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative corner */}
              <div className="absolute -bottom-3 -right-3 w-24 h-24 border-b-2 border-r-2 border-gold/40 rounded-br" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

