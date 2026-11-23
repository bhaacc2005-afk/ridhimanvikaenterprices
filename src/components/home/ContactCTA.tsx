import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ContactCTA() {
  return (
    <section className="py-20 md:py-24 bg-[#142B45] relative overflow-hidden text-white">
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 40px, #ffffff 40px, #ffffff 41px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <span className="gold-accent mx-auto mb-6" />
          <h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mt-4 tracking-tight"
            style={{ fontFamily: "var(--font-heading)", color: "#FFFFFF" }}
          >
            Ready to Discuss Your Requirements?
          </h2>
          <p className="mt-4 text-gray-200 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Get in touch with us to explore how we can support your business needs
            with our range of contracting and service solutions.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="gold" size="lg">
              Contact Us
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
