import { companyInfo } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const credentials = [
  { label: "Registered Name", value: companyInfo.registeredName },
  { label: "Registration Number", value: companyInfo.registrationNumber },
  { label: "Registration Authority", value: companyInfo.registrationAuthority },
  { label: "Firm Type", value: companyInfo.firmType },
  { label: "Business Commencement", value: companyInfo.commencementDate },
];

export function CompanyCredentials() {
  return (
    <section className="py-20 md:py-28 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading title="Company Credentials" />
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-border rounded overflow-hidden">
              <div className="px-6 py-4 bg-navy">
                <h3 className="text-white text-sm font-semibold uppercase tracking-wider">
                  Firm Registration Details
                </h3>
              </div>
              <div className="divide-y divide-border">
                {credentials.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-center px-6 py-4"
                  >
                    <dt className="text-sm text-text-muted font-medium sm:w-48 shrink-0 mb-1 sm:mb-0">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-navy font-semibold">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

