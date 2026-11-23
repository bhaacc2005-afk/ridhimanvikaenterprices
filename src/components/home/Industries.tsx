import { industries } from "@/data/industries";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Industries() {
  const topRow = industries.slice(0, 4);
  const bottomRow = industries.slice(4);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Industries We Serve"
            subtitle="Providing reliable services across diverse sectors and organisational types."
          />
        </ScrollReveal>

        <div className="space-y-6">
          {/* Top Row: 4 Industry Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRow.map((industry, index) => (
              <ScrollReveal key={industry.name} delay={index * 60} className="h-full">
                <div className="border border-[#E5E7EB] rounded p-6 text-center hover:border-[#B99656]/50 transition-colors duration-300 h-full flex flex-col items-center">
                  <div className="w-12 h-12 mx-auto rounded bg-[#142B45]/5 flex items-center justify-center mb-4">
                    <ServiceIcon name={industry.icon} size={22} className="text-[#142B45]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#142B45] mb-2">
                    {industry.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom Row: 3 Industry Cards - Centered */}
          <div className="flex flex-wrap justify-center gap-6">
            {bottomRow.map((industry, index) => (
              <ScrollReveal
                key={industry.name}
                delay={(index + 4) * 60}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
                <div className="border border-[#E5E7EB] rounded p-6 text-center hover:border-[#B99656]/50 transition-colors duration-300 h-full flex flex-col items-center">
                  <div className="w-12 h-12 mx-auto rounded bg-[#142B45]/5 flex items-center justify-center mb-4">
                    <ServiceIcon name={industry.icon} size={22} className="text-[#142B45]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#142B45] mb-2">
                    {industry.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal>
          <p className="text-center mt-10 text-xs text-[#6B7280]">
            These represent the sectors and organisational types we aim to serve. 
            Specific engagements are subject to requirements and mutual agreement.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

