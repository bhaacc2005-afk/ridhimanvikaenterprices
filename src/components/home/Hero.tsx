import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative bg-[#142B45] overflow-hidden text-white">
      {/* Subtle geometric background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#142B45] via-[#1C3A5C] to-[#252B33]" />
        {/* Diagonal lines for subtle texture */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 40px, #ffffff 40px, #ffffff 41px)",
          }}
        />
      </div>

      {/* Gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#B99656]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-white/10 border border-white/15 text-[#B99656] text-xs sm:text-sm font-bold uppercase tracking-[0.14em] mb-4">
            Ridhimanvika Enterprises
          </div>
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white leading-tight tracking-tight mt-2"
            style={{ fontFamily: "var(--font-heading)", color: "#FFFFFF" }}
          >
            Welcome to Ridhimanvika Enterprises
          </h1>
          <p className="mt-4 text-lg sm:text-xl font-semibold text-[#B99656] tracking-wide">
            Reliable Services. Responsible Execution. Lasting Partnerships.
          </p>
          <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed max-w-2xl">
            Ridhimanvika Enterprises delivers integrated commercial transportation, road carrier solutions, manpower staffing, corporate housekeeping, security, electrical &amp; civil works across Telangana and India.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button href="/contact" variant="gold" size="lg">
              Discuss Your Requirements
            </Button>
            <Button href="/services" variant="outline" size="lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom diagonal cut */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 md:h-12"
          preserveAspectRatio="none"
        >
          <path d="M0 48L1440 0V48H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
