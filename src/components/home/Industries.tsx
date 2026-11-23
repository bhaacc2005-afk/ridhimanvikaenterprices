import { industries } from "@/data/industries";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Industries() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Industries We Serve"
            subtitle="Providing reliable services across diverse sectors and organisational types."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <ScrollReveal key={industry.name} delay={index * 60}>
              <div className="border border-border rounded p-6 text-center hover:border-gold/40 transition-colors duration-300">
                <div className="w-12 h-12 mx-auto rounded bg-navy/5 flex items-center justify-center mb-4">
                  <ServiceIcon name={industry.icon} size={22} className="text-navy" />
                </div>
                <h3 className="text-sm font-semibold text-navy mb-2">
                  {industry.name}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <p className="text-center mt-10 text-xs text-text-muted">
            These represent the sectors and organisational types we aim to serve. 
            Specific engagements are subject to requirements and mutual agreement.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

