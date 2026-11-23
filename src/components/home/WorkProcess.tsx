import { businessApproachSteps } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function WorkProcess() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Our Business Approach"
            subtitle="A structured process focused on understanding, planning, execution, and communication."
          />
        </ScrollReveal>

        {/* Desktop: Horizontal Timeline */}
        <ScrollReveal>
          <div className="hidden md:block">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute top-8 left-[12.5%] right-[12.5%] h-[2px] bg-border" />

              <div className="grid grid-cols-4 gap-6">
                {businessApproachSteps.map((step, index) => (
                  <div key={step.number} className="relative text-center">
                    {/* Step number circle */}
                    <div className="relative z-10 w-16 h-16 mx-auto rounded-full bg-navy flex items-center justify-center mb-6">
                      <span className="text-gold font-bold text-lg" style={{ fontFamily: "var(--font-heading)" }}>
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-navy mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed px-2">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Mobile: Vertical Timeline */}
        <div className="md:hidden">
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-border" />

            <div className="space-y-10">
              {businessApproachSteps.map((step, index) => (
                <ScrollReveal key={step.number} delay={index * 100}>
                  <div className="relative">
                    {/* Step number dot */}
                    <div className="absolute -left-8 top-0 w-7 h-7 rounded-full bg-navy flex items-center justify-center z-10">
                      <span className="text-gold text-xs font-bold">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-navy mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

