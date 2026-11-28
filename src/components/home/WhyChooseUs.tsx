import { whyChooseUs } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  Layers,
  LayoutGrid,
  Handshake,
  MessageCircle,
  ShieldCheck,
  Eye,
} from "lucide-react";

const icons = [Layers, LayoutGrid, Handshake, MessageCircle, ShieldCheck, Eye];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Why Choose Ridhimanvika Enterprises"
            subtitle="Practical reasons to consider us for your contracting and service requirements."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index];
            return (
              <ScrollReveal key={item.title} delay={index * 60}>
                <div className="bg-white border border-border rounded p-7 h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-navy/5 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-navy" />
                    </div>
                    <h3 className="text-base font-semibold text-navy leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

